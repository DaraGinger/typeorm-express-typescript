import { Request, Response, NextFunction } from 'express';

import { validateCompletedWork } from './validateCompletedWork';

export async function validatorCreate(req: Request, _res: Response, next: NextFunction): Promise<void> {
  await validateCompletedWork(req, true);
  return next();
}
