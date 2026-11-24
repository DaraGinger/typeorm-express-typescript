import { Request, Response, NextFunction } from 'express';
import { getRepository } from 'typeorm';

import { CompletedWork } from 'orm/entities/completedWorks/CompletedWork';
import { CustomError } from 'utils/response/custom-error/CustomError';

export const edit = async (req: Request, res: Response, next: NextFunction) => {
  const id = req.params.id;
  const { workerId, workTypeId, volume } = req.body;
  const repo = getRepository(CompletedWork);
  try {
    const completedWork = await repo.findOne(id);
    if (!completedWork) {
      return next(
        new CustomError(404, 'General', `Completed work with id:${id} not found.`, ['Completed work not found.']),
      );
    }
    // оновлюємо тільки ті поля, які прийшли
    if (workerId !== undefined) completedWork.workerId = workerId;
    if (workTypeId !== undefined) completedWork.workTypeId = workTypeId;
    if (volume !== undefined) completedWork.volume = volume;

    await repo.save(completedWork);
    res.customSuccess(200, 'Completed work successfully saved.', completedWork);
  } catch (err) {
    return next(new CustomError(409, 'Raw', `Completed work with id:${id} can't be saved.`, null, err));
  }
};
