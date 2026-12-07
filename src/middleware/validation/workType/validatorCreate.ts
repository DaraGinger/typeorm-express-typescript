import { Request, Response, NextFunction } from 'express';
import validator from 'validator';

import { AppError } from '../../../errors/AppError';
import { WorkTypeService } from '../../../services/WorkTypeService';
import { toStr } from '../helpers';

export async function validatorCreate(req: Request, _res: Response, next: NextFunction): Promise<void> {
  const { name, price } = req.body;

  if (validator.isEmpty(toStr(name))) {
    throw new AppError('Work type name is required');
  }
  if (!validator.isLength(toStr(name), { max: 100 })) {
    throw new AppError('Work type name must be at most 100 characters');
  }
  if (price !== undefined && !validator.isFloat(toStr(price), { min: 0 })) {
    throw new AppError('Price must be a number greater than or equal to 0');
  }
  if (await new WorkTypeService().isNameTaken(String(name))) {
    throw new AppError(`Work type '${name}' already exists`);
  }

  return next();
}
