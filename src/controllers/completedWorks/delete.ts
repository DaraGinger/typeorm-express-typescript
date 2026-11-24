import { Request, Response, NextFunction } from 'express';
import { getRepository } from 'typeorm';

import { CompletedWork } from 'orm/entities/completedWorks/CompletedWork';
import { CustomError } from 'utils/response/custom-error/CustomError';

export const destroy = async (req: Request, res: Response, next: NextFunction) => {
  const id = req.params.id;
  const repo = getRepository(CompletedWork);
  try {
    const completedWork = await repo.findOne(id);
    if (!completedWork) {
      return next(new CustomError(404, 'General', 'Not Found', [`Completed work with id:${id} doesn't exist.`]));
    }
    await repo.delete(id);
    res.customSuccess(200, 'Completed work successfully deleted.', { id: completedWork.id });
  } catch (err) {
    return next(new CustomError(400, 'Raw', 'Error', null, err));
  }
};
