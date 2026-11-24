import { Request, Response, NextFunction } from 'express';
import { getRepository } from 'typeorm';

import { WorkType } from 'orm/entities/workType/WorkType';
import { CustomError } from 'utils/response/custom-error/CustomError';

export const list = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const workTypes = await getRepository(WorkType).find();
    res.customSuccess(200, 'List of work types.', workTypes);
  } catch (err) {
    return next(new CustomError(400, 'Raw', `Can't retrieve list of work types.`, null, err));
  }
};
