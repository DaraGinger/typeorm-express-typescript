import { Request, Response, NextFunction } from 'express';

import { CustomError } from 'utils/response/custom-error/CustomError';

import { validateWorker } from './validateWorker';

export const validatorEdit = async (req: Request, res: Response, next: NextFunction) => {
  const errorsValidation = await validateWorker(req, false);
  if (errorsValidation.length !== 0) {
    return next(new CustomError(400, 'Validation', 'Edit worker validation error', null, null, errorsValidation));
  }
  return next();
};
