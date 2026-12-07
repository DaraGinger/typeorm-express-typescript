import { Request, Response } from 'express';

import { CompletedWorkResponseDTO } from '../../dto/CompletedWorkResponseDTO';
import { CompletedWorkService } from '../../services/CompletedWorkService';

export const edit = async (req: Request, res: Response) => {
  const { workerId, workTypeId, volume } = req.body;
  const completedWorkService = new CompletedWorkService();
  const completedWork = await completedWorkService.update(req.params.id, { workerId, workTypeId, volume });
  res.customSuccess(200, 'Completed work successfully saved.', new CompletedWorkResponseDTO(completedWork));
};
