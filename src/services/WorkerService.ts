import { getRepository, Repository, SelectQueryBuilder } from 'typeorm';

import { AppError } from '../errors/AppError';
import { User } from '../orm/entities/users/User';
import { USER_PUBLIC_FIELDS } from '../orm/entities/workers/types';
import { Worker } from '../orm/entities/workers/Worker';

export type WorkerData = Partial<
  Pick<
    Worker,
    | 'userId'
    | 'firstName'
    | 'lastName'
    | 'middleName'
    | 'phoneNumber'
    | 'position'
    | 'paymentType'
    | 'rate'
    | 'hireDate'
    | 'terminationDate'
  >
>;

export class WorkerService {
  private workerRepository: Repository<Worker> = getRepository(Worker);
  private userRepository: Repository<User> = getRepository(User);

  private queryWithRelations(): SelectQueryBuilder<Worker> {
    return this.workerRepository
      .createQueryBuilder('worker')
      .leftJoin('worker.user', 'user')
      .addSelect(USER_PUBLIC_FIELDS)
      .leftJoinAndSelect('worker.completedWorks', 'completedWork')
      .leftJoinAndSelect('completedWork.workType', 'workType')
      .orderBy('worker.id', 'ASC')
      .addOrderBy('completedWork.id', 'ASC');
  }

  async findAll(): Promise<Worker[]> {
    return this.queryWithRelations().getMany();
  }

  async findOne(id: number | string): Promise<Worker> {
    const worker = await this.queryWithRelations().where('worker.id = :id', { id }).getOne();
    if (!worker) {
      throw new AppError(`Worker with id:${id} not found.`, 404, 'General');
    }
    return worker;
  }

  async findById(id: number | string): Promise<Worker | undefined> {
    return this.workerRepository.findOne(id);
  }

  async exists(id: number | string): Promise<boolean> {
    return (await this.workerRepository.count({ where: { id } })) > 0;
  }

  async userExists(userId: number): Promise<boolean> {
    return (await this.userRepository.count({ where: { id: userId } })) > 0;
  }

  async findByUserId(userId: number): Promise<Worker | undefined> {
    return this.workerRepository.findOne({ where: { userId } });
  }

  async create(data: WorkerData): Promise<Worker> {
    const worker = this.workerRepository.create(data);
    await this.workerRepository.save(worker);
    return this.findOne(worker.id);
  }

  async update(id: number | string, data: WorkerData): Promise<Worker> {
    const worker = await this.findById(id);
    if (!worker) {
      throw new AppError(`Worker with id:${id} not found.`, 404, 'General');
    }
    Object.assign(worker, data);

    await this.workerRepository.save(worker);
    return this.findOne(id);
  }

  async delete(id: number | string): Promise<Worker> {
    const worker = await this.findOne(id);
    await this.workerRepository.delete(id);
    return worker;
  }
}
