import { Request, Response, NextFunction } from 'express';

import { CustomError } from 'utils/response/custom-error/CustomError';

import { workerWithRelationsQuery } from './queries';

export const list = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const workers = await workerWithRelationsQuery().getMany();
    res.customSuccess(200, 'List of workers.', workers);
  } catch (err) {
    return next(new CustomError(400, 'Raw', `Can't retrieve list of workers.`, null, err));
  }
};
