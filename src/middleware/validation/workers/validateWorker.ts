import { Request } from 'express';
import validator from 'validator';

import { AppError } from '../../../errors/AppError';
import { POSITIONS, PAYMENT_TYPES } from '../../../orm/entities/workers/types';
import { WorkerService } from '../../../services/WorkerService';
import { DATE_OPTIONS, isSent, toStr } from '../helpers';

const REQUIRED_FIELDS = ['firstName', 'lastName', 'position', 'paymentType', 'rate', 'hireDate'];
const PHONE_PATTERN = /^\+?[0-9\s\-()]{7,20}$/;

export const validateWorker = async (req: Request, isCreate: boolean): Promise<void> => {
  const body = req.body;
  const shouldCheck = (field: string) => isCreate || isSent(body[field]);
  const has = (field: string) => !validator.isEmpty(toStr(body[field]));

  REQUIRED_FIELDS.forEach((field) => {
    if (shouldCheck(field) && !has(field)) {
      throw new AppError(`${field} is required`);
    }
  });

  ['firstName', 'lastName', 'middleName'].forEach((field) => {
    if (has(field) && !validator.isLength(toStr(body[field]), { max: 50 })) {
      throw new AppError(`${field} must be at most 50 characters`);
    }
  });

  if (has('phoneNumber') && !validator.matches(toStr(body.phoneNumber), PHONE_PATTERN)) {
    throw new AppError('Phone number is invalid (7–20 digits, may start with +)');
  }

  if (has('position') && !validator.isIn(toStr(body.position), [...POSITIONS])) {
    throw new AppError(`Position must be one of: ${POSITIONS.join(', ')}`);
  }

  if (has('paymentType') && !validator.isIn(toStr(body.paymentType), [...PAYMENT_TYPES])) {
    throw new AppError(`Payment type must be one of: ${PAYMENT_TYPES.join(', ')}`);
  }

  if (has('rate') && !validator.isFloat(toStr(body.rate), { min: 0 })) {
    throw new AppError('Rate must be a number greater than or equal to 0');
  }

  if (has('hireDate') && !validator.isDate(toStr(body.hireDate), DATE_OPTIONS)) {
    throw new AppError('Hire date must be in format YYYY-MM-DD');
  }
  if (has('terminationDate') && !validator.isDate(toStr(body.terminationDate), DATE_OPTIONS)) {
    throw new AppError('Termination date must be in format YYYY-MM-DD');
  }

  let hireDate = toStr(body.hireDate);
  let terminationDate = toStr(body.terminationDate);
  if (!isCreate && (has('hireDate') || has('terminationDate'))) {
    const existing = await new WorkerService().findById(req.params.id);
    hireDate = has('hireDate') ? hireDate : toStr(existing?.hireDate);
    terminationDate = isSent(body.terminationDate) ? terminationDate : toStr(existing?.terminationDate);
  }
  if (hireDate && terminationDate && terminationDate < hireDate) {
    throw new AppError('Termination date cannot be earlier than hire date');
  }

  if (has('userId')) {
    if (!validator.isInt(toStr(body.userId), { min: 1 })) {
      throw new AppError('userId must be a positive integer');
    }
    const userId = Number(body.userId);
    const workerService = new WorkerService();
    if (!(await workerService.userExists(userId))) {
      throw new AppError(`User with id:${userId} doesn't exist`);
    }
    const linkedWorker = await workerService.findByUserId(userId);
    if (linkedWorker && String(linkedWorker.id) !== String(req.params.id)) {
      throw new AppError(`User with id:${userId} is already linked to worker id:${linkedWorker.id}`);
    }
  }
};
