import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TasksModule } from './tasks/tasks.module';
import { StatusModule } from './status/status.module';
import { Task } from './tasks/entities/task.entity';

/**
 * AppModule
 * Root module of the application
 * Configures database connection, loads environment variables,
 * and imports all feature modules
 */
@Module({
  imports: [
    // Load environment variables from .env file
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),

    // Configure TypeORM with PostgreSQL database
    TypeOrmModule.forRoot({
      // Database connection type
      type: 'postgres',

      // Database connection details (from environment variables)
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '5432', 10),
      username: process.env.DB_USERNAME || 'nestjs',
      password: process.env.DB_PASSWORD || 'postgres123',
      database: process.env.DB_NAME || 'tasks_db',

      // Entity configuration
      entities: [Task],

      // Synchronize schema with database (disable in production)
      synchronize: process.env.DB_SYNCHRONIZE !== 'false',

      // Enable query logging (useful for debugging)
      logging: process.env.DB_LOGGING === 'true',

      // Additional PostgreSQL specific options
      extra: {
        max: 20, // Connection pool size
      },
    }),

    // Import feature modules
    TasksModule,
    StatusModule,
  ],

  // Register the main controller
  controllers: [AppController],

  // Register global providers
  providers: [AppService],
})
export class AppModule {}
