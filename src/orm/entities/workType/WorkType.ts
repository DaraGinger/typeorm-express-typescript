import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('work_types')
export class WorkType {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100, unique: true })
  name: string;

  @Column('decimal', { precision: 10, scale: 2, default: 0 })
  price: number;
}
