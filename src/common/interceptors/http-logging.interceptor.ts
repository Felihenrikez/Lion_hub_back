import {
  CallHandler,
  ExecutionContext,
  Inject,
  Injectable,
  NestInterceptor,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { WINSTON_MODULE_PROVIDER } from 'nest-winston';
import { Observable, catchError, tap, throwError } from 'rxjs';
import { Logger } from 'winston';
import { sanitize, sanitizeHeaders } from '../logger/sanitize';

@Injectable()
export class HttpLoggingInterceptor implements NestInterceptor {
  constructor(
    @Inject(WINSTON_MODULE_PROVIDER) private readonly logger: Logger,
  ) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<unknown> {
    if (context.getType() !== 'http') {
      return next.handle();
    }

    const http = context.switchToHttp();
    const req = http.getRequest<Request>();
    const res = http.getResponse<Response>();
    const startedAt = Date.now();

    const requestLog = {
      type: 'request',
      method: req.method,
      url: req.originalUrl || req.url,
      query: sanitize(req.query),
      params: sanitize(req.params),
      body: sanitize(req.body),
      headers: sanitizeHeaders(req.headers as Record<string, unknown>),
      ip: req.ip,
    };

    this.logger.info('← Incoming request', requestLog);

    return next.handle().pipe(
      tap((data) => {
        this.logger.info('→ Outgoing response', {
          type: 'response',
          method: req.method,
          url: req.originalUrl || req.url,
          statusCode: res.statusCode,
          durationMs: Date.now() - startedAt,
          body: sanitize(data),
        });
      }),
      catchError((error: unknown) => {
        const statusCode =
          typeof error === 'object' &&
          error !== null &&
          'status' in error &&
          typeof (error as { status: unknown }).status === 'number'
            ? (error as { status: number }).status
            : 500;

        const message =
          typeof error === 'object' &&
          error !== null &&
          'message' in error
            ? (error as { message: unknown }).message
            : String(error);

        this.logger.error('→ Outgoing error response', {
          type: 'response',
          method: req.method,
          url: req.originalUrl || req.url,
          statusCode,
          durationMs: Date.now() - startedAt,
          error: sanitize(message),
        });

        return throwError(() => error);
      }),
    );
  }
}
