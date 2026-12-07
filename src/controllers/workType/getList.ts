import { Request, Response } from 'express';

import { WorkTypeResponseDTO } from '../../dto/WorkTypeResponseDTO';
import { WorkTypeService } from '../../services/WorkTypeService';

export const list = async (req: Request, res: Response) => {
  const workTypeService = new WorkTypeService();
  const workTypes = await workTypeService.findAll();
  res.customSuccess(
    200,
    'List of work types.',
    workTypes.map((workType) => new WorkTypeResponseDTO(workType)),
  );
};
