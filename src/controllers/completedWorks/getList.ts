import { Request, Response } from 'express';

import { CompletedWorkResponseDTO } from '../../dto/CompletedWorkResponseDTO';
import { CompletedWorkService } from '../../services/CompletedWorkService';

export const list = async (req: Request, res: Response) => {
  const completedWorkService = new CompletedWorkService();
  const completedWorks = await completedWorkService.findAll();
  res.customSuccess(
    200,
    'List of completed works.',
    completedWorks.map((completedWork) => new CompletedWorkResponseDTO(completedWork)),
  );
};
