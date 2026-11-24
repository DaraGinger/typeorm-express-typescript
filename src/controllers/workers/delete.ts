import { Request, Response, NextFunction } from 'express';
import { getRepository } from 'typeorm';

import { Worker } from 'orm/entities/workers/Worker';
import { CustomError } from 'utils/response/custom-error/CustomError';

export const destroy = async (req: Request, res: Response, next: NextFunction) => {
  const id = req.params.id;
  const repo = getRepository(Worker);
  try {
    const worker = await repo.findOne(id);
    if (!worker) {
      return next(new CustomError(404, 'General', 'Not Found', [`Worker with id:${id} doesn't exist.`]));
    }
    await repo.delete(id);
    res.customSuccess(200, 'Worker successfully deleted.', {
      id: worker.id,
      firstName: worker.firstName,
      lastName: worker.lastName,
    });
  } catch (err) {
    return next(new CustomError(400, 'Raw', 'Error', null, err));
  }
};
