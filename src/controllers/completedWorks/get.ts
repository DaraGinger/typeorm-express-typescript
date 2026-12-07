import { Request, Response } from 'express';

import { CompletedWorkResponseDTO } from '../../dto/CompletedWorkResponseDTO';
import { CompletedWorkService } from '../../services/CompletedWorkService';

export const show = async (req: Request, res: Response) => {
  const completedWorkService = new CompletedWorkService();
  const completedWork = await completedWorkService.findOne(req.params.id);
  res.customSuccess(200, 'Completed work found', new CompletedWorkResponseDTO(completedWork));
};
