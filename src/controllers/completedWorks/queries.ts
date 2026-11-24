import { getRepository } from 'typeorm';

import { CompletedWork } from 'orm/entities/completedWorks/CompletedWork';
import { USER_PUBLIC_FIELDS } from 'orm/entities/workers/types';

// Виконана робота + робітник (і його користувач без пароля) + вид робіт
export const completedWorkWithRelationsQuery = () =>
  getRepository(CompletedWork)
    .createQueryBuilder('completedWork')
    .leftJoinAndSelect('completedWork.worker', 'worker')
    .leftJoin('worker.user', 'user')
    .addSelect(USER_PUBLIC_FIELDS)
    .leftJoinAndSelect('completedWork.workType', 'workType')
    .orderBy('completedWork.id', 'ASC');
