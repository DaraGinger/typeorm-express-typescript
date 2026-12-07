import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';

import { Worker } from '../workers/Worker';
import { WorkType } from '../workType/WorkType';

@Entity('completed_works')
export class CompletedWork {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  workerId: number;

  @ManyToOne(() => Worker, (worker) => worker.completedWorks, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'worker_id' })
  worker: Worker;

  @Column()
  workTypeId: number;

  @ManyToOne(() => WorkType, (workType) => workType.completedWorks, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'work_type_id' })
  workType: WorkType;

  @Column('decimal', { precision: 10, scale: 2 })
  volume: number;
}
