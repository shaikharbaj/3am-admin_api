import { Request, Response, NextFunction } from 'express';

export function errorHandler(
  err: any,
  _req: Request,
  res: Response,
  _next: NextFunction,
) {
  console.error(err);

  // Don't leak stack traces / internal details in production
  const isProduction = process.env.NODE_ENV === 'production';

  res.status(err.status || 500).json({
    success: false,
    message: err.status ? err.message : 'Internal server error',
    ...(isProduction ? {} : { stack: err.stack }),
  });
}
