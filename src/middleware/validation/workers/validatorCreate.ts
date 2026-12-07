import { Request, Response, NextFunction } from 'express';

import { validateWorker } from './validateWorker';

export async function validatorCreate(req: Request, _res: Response, next: NextFunction): Promise<void> {
  await validateWorker(req, true);
  return next();
}
