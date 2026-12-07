import { Request, Response } from 'express';

import { WorkerResponseDTO } from '../../dto/WorkerResponseDTO';
import { WorkerService } from '../../services/WorkerService';

export const list = async (req: Request, res: Response) => {
  const workerService = new WorkerService();
  const workers = await workerService.findAll();
  res.customSuccess(
    200,
    'List of workers.',
    workers.map((worker) => new WorkerResponseDTO(worker)),
  );
};
