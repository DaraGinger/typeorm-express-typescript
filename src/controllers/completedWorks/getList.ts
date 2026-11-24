import { Request, Response, NextFunction } from 'express';

import { CustomError } from 'utils/response/custom-error/CustomError';

import { completedWorkWithRelationsQuery } from './queries';

export const list = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const completedWorks = await completedWorkWithRelationsQuery().getMany();
    res.customSuccess(200, 'List of completed works.', completedWorks);
  } catch (err) {
    return next(new CustomError(400, 'Raw', `Can't retrieve list of completed works.`, null, err));
  }
};
