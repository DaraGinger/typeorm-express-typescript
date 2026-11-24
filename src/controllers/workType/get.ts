import { Request, Response, NextFunction } from 'express';
import { getRepository } from 'typeorm';

import { WorkType } from 'orm/entities/workType/WorkType';
import { CustomError } from 'utils/response/custom-error/CustomError';

export const show = async (req: Request, res: Response, next: NextFunction) => {
  const id = req.params.id;
  try {
    const workType = await getRepository(WorkType).findOne(id);
    if (!workType) {
      return next(new CustomError(404, 'General', `Work type with id:${id} not found.`, ['Work type not found.']));
    }
    res.customSuccess(200, 'Work type found', workType);
  } catch (err) {
    return next(new CustomError(400, 'Raw', 'Error', null, err));
  }
};
