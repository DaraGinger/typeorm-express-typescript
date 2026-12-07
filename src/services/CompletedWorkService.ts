import { getRepository, Repository, SelectQueryBuilder } from 'typeorm';

import { AppError } from '../errors/AppError';
import { CompletedWork } from '../orm/entities/completedWorks/CompletedWork';
import { USER_PUBLIC_FIELDS } from '../orm/entities/workers/types';

export type CompletedWorkData = {
  workerId: number;
  workTypeId: number;
  volume: number;
};

export class CompletedWorkService {
  private completedWorkRepository: Repository<CompletedWork> = getRepository(CompletedWork);

  private queryWithRelations(): SelectQueryBuilder<CompletedWork> {
    return this.completedWorkRepository
      .createQueryBuilder('completedWork')
      .leftJoinAndSelect('completedWork.worker', 'worker')
      .leftJoin('worker.user', 'user')
      .addSelect(USER_PUBLIC_FIELDS)
      .leftJoinAndSelect('completedWork.workType', 'workType')
      .orderBy('completedWork.id', 'ASC');
  }

  async findAll(): Promise<CompletedWork[]> {
    return this.queryWithRelations().getMany();
  }

  async findOne(id: number | string): Promise<CompletedWork> {
    const completedWork = await this.queryWithRelations().where('completedWork.id = :id', { id }).getOne();
    if (!completedWork) {
      throw new AppError(`Completed work with id:${id} not found.`, 404, 'General');
    }
    return completedWork;
  }

  async create(data: CompletedWorkData): Promise<CompletedWork> {
    const completedWork = this.completedWorkRepository.create(data);
    await this.completedWorkRepository.save(completedWork);
    return this.findOne(completedWork.id);
  }

  async update(id: number | string, data: Partial<CompletedWorkData>): Promise<CompletedWork> {
    const completedWork = await this.completedWorkRepository.findOne(id);
    if (!completedWork) {
      throw new AppError(`Completed work with id:${id} not found.`, 404, 'General');
    }
    if (data.workerId !== undefined) completedWork.workerId = data.workerId;
    if (data.workTypeId !== undefined) completedWork.workTypeId = data.workTypeId;
    if (data.volume !== undefined) completedWork.volume = data.volume;

    await this.completedWorkRepository.save(completedWork);
    return this.findOne(id);
  }

  async delete(id: number | string): Promise<CompletedWork> {
    const completedWork = await this.findOne(id);
    await this.completedWorkRepository.delete(id);
    return completedWork;
  }
}
