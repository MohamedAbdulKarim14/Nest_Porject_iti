import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
  Logger,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { Request } from 'express';

/**
 * Logging Interceptor
 * Logs all incoming HTTP requests with method, path, and execution time
 * Format: [METHOD] /path — Xms
 */
@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  private readonly logger = new Logger(LoggingInterceptor.name);

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest<Request>();
    const { method, url } = request;

    // Record the start time
    const startTime = Date.now();

    return next.handle().pipe(
      tap((data) => {
        // Calculate execution time
        const executionTime = Date.now() - startTime;

        // Log the request
        this.logger.log(
          `[${method}] ${url} — ${executionTime}ms`,
          LoggingInterceptor.name,
        );

        return data;
      }),
    );
  }
}
