import { NestFactory, Reflector } from '@nestjs/core';
import { ValidationPipe, ClassSerializerInterceptor } from '@nestjs/common';
import { AppModule } from './app.module';
import { HttpExceptionFilter, AllExceptionsFilter } from './common/filters/http-exception.filter';
import { LoggingInterceptor } from './common/interceptors/logging.interceptor';

/**
 * Bootstrap the NestJS application
 * Configures global pipes, filters, and interceptors
 */
async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // GLOBAL PIPES
  // Validate all incoming request payloads using DTOs
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // Strip properties not in DTO
      forbidNonWhitelisted: true, // Throw error if unknown properties exist
      transform: true, // Automatically transform payloads to DTO instances
      transformOptions: {
        enableImplicitConversion: true, // Enable implicit type conversion
      },
    }),
  );

  // GLOBAL INTERCEPTORS
  // Log all incoming requests with execution time
  app.useGlobalInterceptors(new LoggingInterceptor());

  // Serialize responses using class-transformer
  app.useGlobalInterceptors(
    new ClassSerializerInterceptor(app.get(Reflector)),
  );

  // GLOBAL EXCEPTION FILTERS
  // Handle HTTP exceptions with consistent error response
  app.useGlobalFilters(new HttpExceptionFilter());

  // Catch all unhandled exceptions
  app.useGlobalFilters(new AllExceptionsFilter());

  // Start the application on configured port
  const port = process.env.PORT ?? 3000;
  await app.listen(port);

  console.log(`✅ Application is running on: http://localhost:${port}`);
}

bootstrap();
