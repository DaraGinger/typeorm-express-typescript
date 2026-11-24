import { getRepository } from 'typeorm';

import { USER_PUBLIC_FIELDS } from 'orm/entities/workers/types';
import { Worker } from 'orm/entities/workers/Worker';

// Робітник + його користувач (без пароля) + виконані роботи з видами робіт
export const workerWithRelationsQuery = () =>
  getRepository(Worker)
    .createQueryBuilder('worker')
    .leftJoin('worker.user', 'user')
    .addSelect(USER_PUBLIC_FIELDS)
    .leftJoinAndSelect('worker.completedWorks', 'completedWork')
    .leftJoinAndSelect('completedWork.workType', 'workType')
    .orderBy('worker.id', 'ASC')
    .addOrderBy('completedWork.id', 'ASC');
