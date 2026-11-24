import { Request, Response, NextFunction } from 'express';
import { getRepository } from 'typeorm';

import { Worker } from 'orm/entities/workers/Worker';
import { CustomError } from 'utils/response/custom-error/CustomError';

import { pickWorkerFields } from './pickWorkerFields';

export const edit = async (req: Request, res: Response, next: NextFunction) => {
  const id = req.params.id;
  const repo = getRepository(Worker);
  try {
    const worker = await repo.findOne(id);
    if (!worker) {
      return next(new CustomError(404, 'General', `Worker with id:${id} not found.`, ['Worker not found.']));
    }
    // оновлюємо тільки ті поля, які прийшли
    Object.assign(worker, pickWorkerFields(req.body));

    await repo.save(worker);
    res.customSuccess(200, 'Worker successfully saved.', worker);
  } catch (err) {
    return next(new CustomError(409, 'Raw', `Worker with id:${id} can't be saved.`, null, err));
  }
};
