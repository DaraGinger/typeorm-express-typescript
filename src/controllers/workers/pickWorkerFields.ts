import { WORKER_FIELDS } from 'orm/entities/workers/types';

import { WorkerData } from '../../services/WorkerService';

export const pickWorkerFields = (body: Record<string, unknown>): WorkerData => {
  const data: Record<string, unknown> = {};
  WORKER_FIELDS.forEach((field) => {
    if (body[field] !== undefined) {
      data[field] = body[field] === '' ? null : body[field];
    }
  });
  return data as WorkerData;
};
