import { Request, Response } from 'express';

import { WorkTypeResponseDTO } from '../../dto/WorkTypeResponseDTO';
import { WorkTypeService } from '../../services/WorkTypeService';

export const edit = async (req: Request, res: Response) => {
  const { name, price } = req.body;
  const workTypeService = new WorkTypeService();
  const workType = await workTypeService.update(req.params.id, { name, price });
  res.customSuccess(200, 'Work type successfully saved.', new WorkTypeResponseDTO(workType));
};
