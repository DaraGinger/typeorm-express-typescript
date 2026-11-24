import { Request, Response, NextFunction } from 'express';
import { getRepository } from 'typeorm';

import { WorkType } from 'orm/entities/workType/WorkType';
import { CustomError } from 'utils/response/custom-error/CustomError';

export const create = async (req: Request, res: Response, next: NextFunction) => {
  const { name, price } = req.body;
  const repo = getRepository(WorkType);
  try {
    const workType = repo.create({ name, price });
    await repo.save(workType);
    res.customSuccess(201, 'Work type successfully created.', workType);
  } catch (err) {
    return next(new CustomError(400, 'Raw', `Work type '${name}' can't be created.`, null, err));
  }
};
