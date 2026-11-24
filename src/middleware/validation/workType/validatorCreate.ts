import { Request, Response, NextFunction } from 'express';
import { getRepository } from 'typeorm';

import { WorkType } from 'orm/entities/workType/WorkType';
import { CustomError } from 'utils/response/custom-error/CustomError';
import { ErrorValidation } from 'utils/response/custom-error/types';

export const validatorCreate = async (req: Request, res: Response, next: NextFunction) => {
  const { name, price } = req.body;
  const errorsValidation: ErrorValidation[] = [];

  if (!name) errorsValidation.push({ name: 'Name is required' });
  if (price !== undefined && (isNaN(Number(price)) || Number(price) < 0)) {
    errorsValidation.push({ price: 'Price must be a non-negative number' });
  }
  if (name && (await getRepository(WorkType).findOne({ name }))) {
    errorsValidation.push({ name: `Work type '${name}' already exists` });
  }

  if (errorsValidation.length !== 0) {
    return next(new CustomError(400, 'Validation', 'Create work type validation error', null, null, errorsValidation));
  }
  return next();
};
