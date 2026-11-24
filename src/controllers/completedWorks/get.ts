import { Request, Response, NextFunction } from 'express';
import { getRepository } from 'typeorm';

import { CompletedWork } from 'orm/entities/completedWorks/CompletedWork';
import { CustomError } from 'utils/response/custom-error/CustomError';

export const show = async (req: Request, res: Response, next: NextFunction) => {
  const id = req.params.id;
  try {
    const completedWork = await getRepository(CompletedWork).findOne(id, { relations: ['worker', 'workType'] });
    if (!completedWork) {
      return next(
        new CustomError(404, 'General', `Completed work with id:${id} not found.`, ['Completed work not found.']),
      );
    }
    res.customSuccess(200, 'Completed work found', completedWork);
  } catch (err) {
    return next(new CustomError(400, 'Raw', 'Error', null, err));
  }
};
