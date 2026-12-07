import { Request } from 'express';
import validator from 'validator';

import { AppError } from '../../../errors/AppError';
import { WorkerService } from '../../../services/WorkerService';
import { WorkTypeService } from '../../../services/WorkTypeService';
import { isSent, toStr } from '../helpers';

export const validateCompletedWork = async (req: Request, isCreate: boolean): Promise<void> => {
  const { workerId, workTypeId, volume } = req.body;

  if (isCreate || isSent(workerId)) {
    if (validator.isEmpty(toStr(workerId))) {
      throw new AppError('workerId is required');
    }
    if (!validator.isInt(toStr(workerId), { min: 1 })) {
      throw new AppError('workerId must be a positive integer');
    }
    if (!(await new WorkerService().exists(Number(workerId)))) {
      throw new AppError(`Worker with id:${workerId} doesn't exist`);
    }
  }

  if (isCreate || isSent(workTypeId)) {
    if (validator.isEmpty(toStr(workTypeId))) {
      throw new AppError('workTypeId is required');
    }
    if (!validator.isInt(toStr(workTypeId), { min: 1 })) {
      throw new AppError('workTypeId must be a positive integer');
    }
    if (!(await new WorkTypeService().exists(Number(workTypeId)))) {
      throw new AppError(`Work type with id:${workTypeId} doesn't exist`);
    }
  }

  if (isCreate || isSent(volume)) {
    if (validator.isEmpty(toStr(volume))) {
      throw new AppError('volume is required');
    }
    if (!validator.isFloat(toStr(volume), { gt: 0 })) {
      throw new AppError('Volume must be a number greater than 0');
    }
  }
};
