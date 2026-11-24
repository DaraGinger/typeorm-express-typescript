import { Request, Response, NextFunction } from 'express';

import { CustomError } from 'utils/response/custom-error/CustomError';

import { workerWithRelationsQuery } from './queries';

export const show = async (req: Request, res: Response, next: NextFunction) => {
  const id = req.params.id;
  try {
    const worker = await workerWithRelationsQuery().where('worker.id = :id', { id }).getOne();
    if (!worker) {
      return next(new CustomError(404, 'General', `Worker with id:${id} not found.`, ['Worker not found.']));
    }
    res.customSuccess(200, 'Worker found', worker);
  } catch (err) {
    return next(new CustomError(400, 'Raw', 'Error', null, err));
  }
};
