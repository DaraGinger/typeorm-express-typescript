import { WORKER_FIELDS } from 'orm/entities/workers/types';
import { Worker } from 'orm/entities/workers/Worker';

// Бере з тіла запиту лише дозволені поля, щоб не можна було, наприклад, підмінити id
export const pickWorkerFields = (body: Record<string, unknown>): Partial<Worker> => {
  const data: Record<string, unknown> = {};
  WORKER_FIELDS.forEach((field) => {
    if (body[field] !== undefined) {
      data[field] = body[field] === '' ? null : body[field];
    }
  });
  return data as Partial<Worker>;
};
