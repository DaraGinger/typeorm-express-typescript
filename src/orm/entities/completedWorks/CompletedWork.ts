import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';

import { Worker } from '../workers/Worker';
import { WorkType } from '../workType/WorkType';

// Запис про виконану роботу: який робітник, який вид робіт і в якому обсязі
@Entity('completed_works')
export class CompletedWork {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  workerId: number;

  // Кожен запис належить рівно одному робітнику, а робітник може мати багато записів
  @ManyToOne(() => Worker, (worker) => worker.completedWorks, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'worker_id' })
  worker: Worker;

  @Column()
  workTypeId: number;

  // Кожен запис стосується рівно одного виду робіт, а вид робіт може виконуватися багато разів
  @ManyToOne(() => WorkType, (workType) => workType.completedWorks, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'work_type_id' })
  workType: WorkType;

  // Обсяг у одиницях виду робіт (м², м³, шт...)
  @Column('decimal', { precision: 10, scale: 2 })
  volume: number;
}
