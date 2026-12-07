import { Request, Response, NextFunction } from 'express';

import { CustomError } from '../utils/response/custom-error/CustomError';

export const errorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
  if (err instanceof CustomError) {
    return res.status(err.HttpStatusCode).json(err.JSON);
  }

  const internalError = new CustomError(500, 'Raw', 'Internal server error', [err.message], err);
  return res.status(internalError.HttpStatusCode).json(internalError.JSON);
};
