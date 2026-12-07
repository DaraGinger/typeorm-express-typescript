import { Request, Response } from 'express';

import { WorkTypeResponseDTO } from '../../dto/WorkTypeResponseDTO';
import { WorkTypeService } from '../../services/WorkTypeService';

export const destroy = async (req: Request, res: Response) => {
  const workTypeService = new WorkTypeService();
  const workType = await workTypeService.delete(req.params.id);
  res.customSuccess(200, 'Work type successfully deleted.', new WorkTypeResponseDTO(workType));
};
