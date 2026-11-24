import { Request, Response, NextFunction } from 'express';
import { getRepository } from 'typeorm';

import { WorkType } from 'orm/entities/workType/WorkType';
import { CustomError } from 'utils/response/custom-error/CustomError';

export const destroy = async (req: Request, res: Response, next: NextFunction) => {
  const id = req.params.id;
  const repo = getRepository(WorkType);
  try {
    const workType = await repo.findOne(id);
    if (!workType) {
      return next(new CustomError(404, 'General', 'Not Found', [`Work type with id:${id} doesn't exist.`]));
    }
    await repo.delete(id);
    res.customSuccess(200, 'Work type successfully deleted.', { id: workType.id, name: workType.name });
  } catch (err) {
    return next(new CustomError(400, 'Raw', 'Error', null, err));
  }
};
