import { Request, Response, NextFunction } from 'express';

import { CustomError } from 'utils/response/custom-error/CustomError';

import { validateWorker } from './validateWorker';

export const validatorCreate = async (req: Request, res: Response, next: NextFunction) => {
  const errorsValidation = await validateWorker(req, true);
  if (errorsValidation.length !== 0) {
    return next(new CustomError(400, 'Validation', 'Create worker validation error', null, null, errorsValidation));
  }
  return next();
};
