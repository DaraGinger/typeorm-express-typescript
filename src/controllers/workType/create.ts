import { Request, Response } from 'express';

import { WorkTypeResponseDTO } from '../../dto/WorkTypeResponseDTO';
import { WorkTypeService } from '../../services/WorkTypeService';

export const create = async (req: Request, res: Response) => {
  const { name, price } = req.body;
  const workTypeService = new WorkTypeService();
  const workType = await workTypeService.create({ name, price });
  res.customSuccess(201, 'Work type successfully created.', new WorkTypeResponseDTO(workType));
};
