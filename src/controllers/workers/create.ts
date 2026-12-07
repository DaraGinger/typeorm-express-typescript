import { Request, Response } from 'express';

import { WorkerResponseDTO } from '../../dto/WorkerResponseDTO';
import { WorkerService } from '../../services/WorkerService';

import { pickWorkerFields } from './pickWorkerFields';

export const create = async (req: Request, res: Response) => {
  const workerService = new WorkerService();
  const worker = await workerService.create(pickWorkerFields(req.body));
  res.customSuccess(201, 'Worker successfully created.', new WorkerResponseDTO(worker));
};
