import { Request, Response, NextFunction } from 'express';
import { getRepository } from 'typeorm';

import { Worker } from 'orm/entities/workers/Worker';
import { CustomError } from 'utils/response/custom-error/CustomError';

export const list = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const workers = await getRepository(Worker).find({ order: { id: 'ASC' } });
    res.customSuccess(200, 'List of workers.', workers);
  } catch (err) {
    return next(new CustomError(400, 'Raw', `Can't retrieve list of workers.`, null, err));
  }
};
