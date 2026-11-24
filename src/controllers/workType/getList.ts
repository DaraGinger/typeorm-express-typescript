import { Request, Response, NextFunction } from 'express';

import { CustomError } from 'utils/response/custom-error/CustomError';

import { workTypeWithRelationsQuery } from './queries';

export const list = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const workTypes = await workTypeWithRelationsQuery().getMany();
    res.customSuccess(200, 'List of work types.', workTypes);
  } catch (err) {
    return next(new CustomError(400, 'Raw', `Can't retrieve list of work types.`, null, err));
  }
};
