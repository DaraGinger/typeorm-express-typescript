import { getRepository, Not, Repository, SelectQueryBuilder } from 'typeorm';

import { AppError } from '../errors/AppError';
import { WorkType } from '../orm/entities/workType/WorkType';

export type WorkTypeData = {
  name: string;
  price?: number;
};

export class WorkTypeService {
  private workTypeRepository: Repository<WorkType> = getRepository(WorkType);

  private queryWithRelations(): SelectQueryBuilder<WorkType> {
    return this.workTypeRepository
      .createQueryBuilder('workType')
      .leftJoinAndSelect('workType.completedWorks', 'completedWork')
      .leftJoinAndSelect('completedWork.worker', 'worker')
      .orderBy('workType.id', 'ASC')
      .addOrderBy('completedWork.id', 'ASC');
  }

  async findAll(): Promise<WorkType[]> {
    return this.queryWithRelations().getMany();
  }

  async findOne(id: number | string): Promise<WorkType> {
    const workType = await this.queryWithRelations().where('workType.id = :id', { id }).getOne();
    if (!workType) {
      throw new AppError(`Work type with id:${id} not found.`, 404, 'General');
    }
    return workType;
  }

  async exists(id: number | string): Promise<boolean> {
    return (await this.workTypeRepository.count({ where: { id } })) > 0;
  }

  async isNameTaken(name: string, excludeId?: number | string): Promise<boolean> {
    const where = excludeId ? { name, id: Not(Number(excludeId)) } : { name };
    return (await this.workTypeRepository.count({ where })) > 0;
  }

  async create(data: WorkTypeData): Promise<WorkType> {
    const workType = this.workTypeRepository.create(data);
    await this.workTypeRepository.save(workType);
    return this.findOne(workType.id);
  }

  async update(id: number | string, data: Partial<WorkTypeData>): Promise<WorkType> {
    const workType = await this.workTypeRepository.findOne(id);
    if (!workType) {
      throw new AppError(`Work type with id:${id} not found.`, 404, 'General');
    }
    if (data.name !== undefined) workType.name = data.name;
    if (data.price !== undefined) workType.price = data.price;

    await this.workTypeRepository.save(workType);
    return this.findOne(id);
  }

  async delete(id: number | string): Promise<WorkType> {
    const workType = await this.findOne(id);
    await this.workTypeRepository.delete(id);
    return workType;
  }
}
