import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm';

import { CompletedWork } from '../completedWorks/CompletedWork';

@Entity('work_types')
export class WorkType {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100, unique: true })
  name: string;

  @Column('decimal', { precision: 10, scale: 2, default: 0 })
  price: number;

  // Зворотна сторона зв'язку: усі виконання цього виду робіт
  @OneToMany(() => CompletedWork, (completedWork) => completedWork.workType)
  completedWorks: CompletedWork[];
}
