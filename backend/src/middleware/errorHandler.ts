import { Request, Response, NextFunction } from 'express';
import Logger from '../utils/logger';

export interface AppError extends Error {
  statusCode?: number;
}

const errorHandler = (err: AppError, req: Request, res: Response, next: NextFunction) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';

  Logger.error(`[${req.method}] ${req.path} >> ${statusCode} - ${message}`);
  if (err.stack) {
    Logger.debug(err.stack);
  }

  res.status(statusCode).json({
    status: 'error',
    statusCode,
    message,
    // only include stack in development
    stack: process.env.NODE_ENV === 'development' ? err.stack : undefined,
  });
};

export default errorHandler;
