import { Entity, PrimaryGeneratedColumn, Column, OneToOne, OneToMany, JoinColumn } from 'typeorm';

import { CompletedWork } from '../completedWorks/CompletedWork';
import { User } from '../users/User';

import { POSITIONS, PAYMENT_TYPES, Position, PaymentType } from './types';

@Entity('workers')
export class Worker {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  userId: number;

  @OneToOne(() => User, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({ length: 50 })
  firstName: string;

  @Column({ length: 50 })
  lastName: string;

  @Column({ length: 50, nullable: true })
  middleName: string;

  @Column({ length: 20, nullable: true })
  phoneNumber: string;

  @Column({ type: 'enum', enum: POSITIONS })
  position: Position;

  @Column({ type: 'enum', enum: PAYMENT_TYPES })
  paymentType: PaymentType;

  @Column('decimal', { precision: 10, scale: 2, default: 0 })
  rate: number;

  @Column({ type: 'date' })
  hireDate: string;

  @Column({ type: 'date', nullable: true })
  terminationDate: string;

  // Зворотна сторона зв'язку: усі роботи, виконані цим робітником
  @OneToMany(() => CompletedWork, (completedWork) => completedWork.worker)
  completedWorks: CompletedWork[];
}
