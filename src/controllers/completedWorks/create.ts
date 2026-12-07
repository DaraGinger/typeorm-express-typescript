import { Request, Response } from 'express';

import { CompletedWorkResponseDTO } from '../../dto/CompletedWorkResponseDTO';
import { CompletedWorkService } from '../../services/CompletedWorkService';

export const create = async (req: Request, res: Response) => {
  const { workerId, workTypeId, volume } = req.body;
  const completedWorkService = new CompletedWorkService();
  const completedWork = await completedWorkService.create({ workerId, workTypeId, volume });
  res.customSuccess(201, 'Completed work successfully created.', new CompletedWorkResponseDTO(completedWork));
};
