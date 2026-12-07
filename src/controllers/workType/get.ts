import { Request, Response } from 'express';

import { WorkTypeResponseDTO } from '../../dto/WorkTypeResponseDTO';
import { WorkTypeService } from '../../services/WorkTypeService';

export const show = async (req: Request, res: Response) => {
  const workTypeService = new WorkTypeService();
  const workType = await workTypeService.findOne(req.params.id);
  res.customSuccess(200, 'Work type found', new WorkTypeResponseDTO(workType));
};
