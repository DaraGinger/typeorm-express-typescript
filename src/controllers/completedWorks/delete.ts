import { Request, Response } from 'express';

import { CompletedWorkResponseDTO } from '../../dto/CompletedWorkResponseDTO';
import { CompletedWorkService } from '../../services/CompletedWorkService';

export const destroy = async (req: Request, res: Response) => {
  const completedWorkService = new CompletedWorkService();
  const completedWork = await completedWorkService.delete(req.params.id);
  res.customSuccess(200, 'Completed work successfully deleted.', new CompletedWorkResponseDTO(completedWork));
};
