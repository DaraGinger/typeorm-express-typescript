import { Request, Response, NextFunction } from 'express';
import { getRepository } from 'typeorm';

import { Worker } from 'orm/entities/workers/Worker';
import { CustomError } from 'utils/response/custom-error/CustomError';

export const show = async (req: Request, res: Response, next: NextFunction) => {
  const id = req.params.id;
  try {
    const worker = await getRepository(Worker).findOne(id);
    if (!worker) {
      return next(new CustomError(404, 'General', `Worker with id:${id} not found.`, ['Worker not found.']));
    }
    res.customSuccess(200, 'Worker found', worker);
  } catch (err) {
    return next(new CustomError(400, 'Raw', 'Error', null, err));
  }
};
