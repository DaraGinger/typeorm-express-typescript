import { Request, Response } from 'express';

import { WorkerResponseDTO } from '../../dto/WorkerResponseDTO';
import { WorkerService } from '../../services/WorkerService';

import { pickWorkerFields } from './pickWorkerFields';

export const edit = async (req: Request, res: Response) => {
  const workerService = new WorkerService();
  const worker = await workerService.update(req.params.id, pickWorkerFields(req.body));
  res.customSuccess(200, 'Worker successfully saved.', new WorkerResponseDTO(worker));
};
