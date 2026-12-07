import { Request, Response, NextFunction } from 'express';

import { validateWorker } from './validateWorker';

export async function validatorEdit(req: Request, _res: Response, next: NextFunction): Promise<void> {
  await validateWorker(req, false);
  return next();
}
