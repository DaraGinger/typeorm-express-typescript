import { Request, Response, NextFunction } from 'express';

import { CustomError } from 'utils/response/custom-error/CustomError';

import { completedWorkWithRelationsQuery } from './queries';

export const show = async (req: Request, res: Response, next: NextFunction) => {
  const id = req.params.id;
  try {
    const completedWork = await completedWorkWithRelationsQuery().where('completedWork.id = :id', { id }).getOne();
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
