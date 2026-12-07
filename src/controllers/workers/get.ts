import { Request, Response } from 'express';

import { WorkerResponseDTO } from '../../dto/WorkerResponseDTO';
import { WorkerService } from '../../services/WorkerService';

export const show = async (req: Request, res: Response) => {
  const workerService = new WorkerService();
  const worker = await workerService.findOne(req.params.id);
  res.customSuccess(200, 'Worker found', new WorkerResponseDTO(worker));
};
