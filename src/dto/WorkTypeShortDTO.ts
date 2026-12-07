import { WorkType } from '../orm/entities/workType/WorkType';

export class WorkTypeShortDTO {
  id: number;
  name: string;
  price: number;

  constructor(workType: WorkType) {
    this.id = workType.id;
    this.name = workType.name;
    this.price = Number(workType.price);
  }
}
