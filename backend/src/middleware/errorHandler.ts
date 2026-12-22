import { NextFunction, Request, Response } from 'express';

export class ApiError extends Error {
  statusCode: number;

  constructor(statusCode: number, message: string) {
    super(message);
    this.statusCode = statusCode;
    this.name = 'ApiError';
  }
}

export function notFoundHandler(_req: Request, res: Response): void {
  res.status(404).json({
    error: 'Route not found',
  });
}

export function errorHandler(
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  if (err instanceof ApiError) {
    res.status(err.statusCode).json({ error: err.message });
    return;
  }

  if (err.name === 'PayloadTooLargeError') {
    res.status(413).json({
      error: 'The submitted document exceeds the maximum allowed request size.',
    });
    return;
  }

  console.error('[Unhandled Error]', err);
  res.status(500).json({
    error: 'An unexpected server error occurred. Please try again.',
  });
}
