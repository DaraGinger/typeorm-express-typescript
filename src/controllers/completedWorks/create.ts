import { Request, Response, NextFunction } from 'express';
import { getRepository } from 'typeorm';

import { CompletedWork } from 'orm/entities/completedWorks/CompletedWork';
import { CustomError } from 'utils/response/custom-error/CustomError';

export const create = async (req: Request, res: Response, next: NextFunction) => {
  const { workerId, workTypeId, volume } = req.body;
  const repo = getRepository(CompletedWork);
  try {
    const completedWork = repo.create({ workerId, workTypeId, volume });
    await repo.save(completedWork);
    res.customSuccess(201, 'Completed work successfully created.', completedWork);
  } catch (err) {
    return next(new CustomError(400, 'Raw', `Completed work can't be created.`, null, err));
  }
};
