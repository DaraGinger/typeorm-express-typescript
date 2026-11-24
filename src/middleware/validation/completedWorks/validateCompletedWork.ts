import { Request } from 'express';
import { getRepository } from 'typeorm';

import { Worker } from 'orm/entities/workers/Worker';
import { WorkType } from 'orm/entities/workType/WorkType';
import { ErrorValidation } from 'utils/response/custom-error/types';

const isEmptyValue = (value: unknown) => value === undefined || value === null || value === '';

// isCreate = true — усі поля обов'язкові;
// isCreate = false (редагування) — перевіряємо тільки ті поля, що прийшли
export const validateCompletedWork = async (req: Request, isCreate: boolean): Promise<ErrorValidation[]> => {
  const { workerId, workTypeId, volume } = req.body;
  const errors: ErrorValidation[] = [];
  const shouldCheck = (value: unknown) => isCreate || value !== undefined;

  if (shouldCheck(workerId)) {
    if (isEmptyValue(workerId)) {
      errors.push({ workerId: 'workerId is required' });
    } else if (!Number.isInteger(Number(workerId))) {
      errors.push({ workerId: 'workerId must be an integer' });
    } else if (!(await getRepository(Worker).findOne(Number(workerId)))) {
      errors.push({ workerId: `Worker with id:${workerId} doesn't exist` });
    }
  }

  if (shouldCheck(workTypeId)) {
    if (isEmptyValue(workTypeId)) {
      errors.push({ workTypeId: 'workTypeId is required' });
    } else if (!Number.isInteger(Number(workTypeId))) {
      errors.push({ workTypeId: 'workTypeId must be an integer' });
    } else if (!(await getRepository(WorkType).findOne(Number(workTypeId)))) {
      errors.push({ workTypeId: `Work type with id:${workTypeId} doesn't exist` });
    }
  }

  if (shouldCheck(volume)) {
    if (isEmptyValue(volume)) {
      errors.push({ volume: 'volume is required' });
    } else if (isNaN(Number(volume)) || Number(volume) <= 0) {
      errors.push({ volume: 'Volume must be a positive number' });
    }
  }

  return errors;
};
