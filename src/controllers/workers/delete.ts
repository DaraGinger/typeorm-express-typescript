import { Request, Response } from 'express';

import { WorkerResponseDTO } from '../../dto/WorkerResponseDTO';
import { WorkerService } from '../../services/WorkerService';

export const destroy = async (req: Request, res: Response) => {
  const workerService = new WorkerService();
  const worker = await workerService.delete(req.params.id);
  res.customSuccess(200, 'Worker successfully deleted.', new WorkerResponseDTO(worker));
};
