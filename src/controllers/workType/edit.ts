import { Request, Response, NextFunction } from 'express';
import { getRepository } from 'typeorm';

import { WorkType } from 'orm/entities/workType/WorkType';
import { CustomError } from 'utils/response/custom-error/CustomError';

export const edit = async (req: Request, res: Response, next: NextFunction) => {
  const id = req.params.id;
  const { name, price } = req.body;
  const repo = getRepository(WorkType);
  try {
    const workType = await repo.findOne(id);
    if (!workType) {
      return next(new CustomError(404, 'General', `Work type with id:${id} not found.`, ['Work type not found.']));
    }
    if (name !== undefined) workType.name = name;
    if (price !== undefined) workType.price = price;

    await repo.save(workType);
    res.customSuccess(200, 'Work type successfully saved.', workType);
  } catch (err) {
    return next(new CustomError(409, 'Raw', `Work type with id:${id} can't be saved.`, null, err));
  }
};
