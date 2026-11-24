import { Request, Response, NextFunction } from 'express';
import { getRepository } from 'typeorm';

import { CompletedWork } from 'orm/entities/completedWorks/CompletedWork';
import { CustomError } from 'utils/response/custom-error/CustomError';

export const list = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const completedWorks = await getRepository(CompletedWork).find({
      relations: ['worker', 'workType'],
      order: { id: 'ASC' },
    });
    res.customSuccess(200, 'List of completed works.', completedWorks);
  } catch (err) {
    return next(new CustomError(400, 'Raw', `Can't retrieve list of completed works.`, null, err));
  }
};
