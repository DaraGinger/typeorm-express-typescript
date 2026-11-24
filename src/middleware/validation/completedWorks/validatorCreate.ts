import { Request, Response, NextFunction } from 'express';

import { CustomError } from 'utils/response/custom-error/CustomError';

import { validateCompletedWork } from './validateCompletedWork';

export const validatorCreate = async (req: Request, res: Response, next: NextFunction) => {
  const errorsValidation = await validateCompletedWork(req, true);
  if (errorsValidation.length !== 0) {
    return next(
      new CustomError(400, 'Validation', 'Create completed work validation error', null, null, errorsValidation),
    );
  }
  return next();
};
