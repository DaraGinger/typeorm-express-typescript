import { Request } from 'express';
import { getRepository } from 'typeorm';
import validator from 'validator';

import { User } from 'orm/entities/users/User';
import { POSITIONS, PAYMENT_TYPES } from 'orm/entities/workers/types';
import { Worker } from 'orm/entities/workers/Worker';
import { ErrorValidation } from 'utils/response/custom-error/types';

const isEmptyValue = (value: unknown) => value === undefined || value === null || value === '';
const isValidDate = (value: unknown) =>
  typeof value === 'string' && validator.isDate(value, { format: 'YYYY-MM-DD', strictMode: true });

// isCreate = true — обов'язкові поля мають бути в запиті;
// isCreate = false (редагування) — перевіряємо тільки ті поля, що прийшли
export const validateWorker = async (req: Request, isCreate: boolean): Promise<ErrorValidation[]> => {
  const body = req.body;
  const errors: ErrorValidation[] = [];
  const has = (field: string) => !isEmptyValue(body[field]);

  const required = ['firstName', 'lastName', 'position', 'paymentType', 'rate', 'hireDate'];
  required.forEach((field) => {
    if (isCreate ? !has(field) : body[field] !== undefined && !has(field)) {
      errors.push({ [field]: `${field} is required` });
    }
  });

  ['firstName', 'lastName', 'middleName'].forEach((field) => {
    if (has(field) && String(body[field]).length > 50) {
      errors.push({ [field]: `${field} must be at most 50 characters` });
    }
  });

  if (has('phoneNumber') && !/^\+?[0-9\s\-()]{7,20}$/.test(String(body.phoneNumber))) {
    errors.push({ phoneNumber: 'Phone number is invalid (7–20 digits, may start with +)' });
  }

  if (has('position') && !POSITIONS.includes(body.position)) {
    errors.push({ position: `Position must be one of: ${POSITIONS.join(', ')}` });
  }

  if (has('paymentType') && !PAYMENT_TYPES.includes(body.paymentType)) {
    errors.push({ paymentType: `Payment type must be one of: ${PAYMENT_TYPES.join(', ')}` });
  }

  if (has('rate') && (isNaN(Number(body.rate)) || Number(body.rate) < 0)) {
    errors.push({ rate: 'Rate must be a non-negative number' });
  }

  if (has('hireDate') && !isValidDate(body.hireDate)) {
    errors.push({ hireDate: 'Hire date must be in format YYYY-MM-DD' });
  }
  if (has('terminationDate') && !isValidDate(body.terminationDate)) {
    errors.push({ terminationDate: 'Termination date must be in format YYYY-MM-DD' });
  }

  // Дата звільнення не може бути раніше дати прийому
  let hireDate = body.hireDate;
  let terminationDate = body.terminationDate;
  const workerId = req.params.id;
  if (!isCreate && (has('hireDate') || has('terminationDate'))) {
    const existing = await getRepository(Worker).findOne(workerId);
    hireDate = has('hireDate') ? hireDate : existing?.hireDate;
    terminationDate = body.terminationDate !== undefined ? terminationDate : existing?.terminationDate;
  }
  if (isValidDate(hireDate) && isValidDate(terminationDate) && terminationDate < hireDate) {
    errors.push({ terminationDate: 'Termination date cannot be earlier than hire date' });
  }

  // userId: користувач має існувати і ще не бути прив'язаним до іншого працівника
  if (has('userId')) {
    const userId = Number(body.userId);
    if (!Number.isInteger(userId)) {
      errors.push({ userId: 'userId must be an integer' });
    } else if (!(await getRepository(User).findOne(userId))) {
      errors.push({ userId: `User with id:${userId} doesn't exist` });
    } else {
      const linked = await getRepository(Worker).findOne({ where: { userId } });
      if (linked && String(linked.id) !== String(workerId)) {
        errors.push({ userId: `User with id:${userId} is already linked to worker id:${linked.id}` });
      }
    }
  }

  return errors;
};
