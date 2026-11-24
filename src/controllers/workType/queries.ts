import { getRepository } from 'typeorm';

import { WorkType } from 'orm/entities/workType/WorkType';

// Вид робіт + усі його виконання + робітники, які їх виконали
export const workTypeWithRelationsQuery = () =>
  getRepository(WorkType)
    .createQueryBuilder('workType')
    .leftJoinAndSelect('workType.completedWorks', 'completedWork')
    .leftJoinAndSelect('completedWork.worker', 'worker')
    .orderBy('workType.id', 'ASC')
    .addOrderBy('completedWork.id', 'ASC');
