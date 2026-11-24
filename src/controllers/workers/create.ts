import { Request, Response, NextFunction } from 'express';
import { getRepository } from 'typeorm';

import { Worker } from 'orm/entities/workers/Worker';
import { CustomError } from 'utils/response/custom-error/CustomError';

import { pickWorkerFields } from './pickWorkerFields';

export const create = async (req: Request, res: Response, next: NextFunction) => {
  const repo = getRepository(Worker);
  try {
    const worker = repo.create(pickWorkerFields(req.body));
    await repo.save(worker);
    res.customSuccess(201, 'Worker successfully created.', worker);
  } catch (err) {
    return next(new CustomError(400, 'Raw', `Worker can't be created.`, null, err));
  }
};
