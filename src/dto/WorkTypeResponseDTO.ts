import { WorkType } from '../orm/entities/workType/WorkType';

import { WorkerShortDTO } from './WorkerShortDTO';

type WorkTypeCompletedWork = {
  id: number;
  volume: number;
  worker: WorkerShortDTO | null;
};

export class WorkTypeResponseDTO {
  id: number;
  name: string;
  price: number;
  completedWorks: WorkTypeCompletedWork[];

  constructor(workType: WorkType) {
    this.id = workType.id;
    this.name = workType.name;
    this.price = Number(workType.price);
    this.completedWorks = (workType.completedWorks ?? []).map((completedWork) => ({
      id: completedWork.id,
      volume: Number(completedWork.volume),
      worker: completedWork.worker ? new WorkerShortDTO(completedWork.worker) : null,
    }));
  }
}
