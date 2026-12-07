import { CompletedWork } from '../orm/entities/completedWorks/CompletedWork';

import { WorkerShortDTO } from './WorkerShortDTO';
import { WorkTypeShortDTO } from './WorkTypeShortDTO';

export class CompletedWorkResponseDTO {
  id: number;
  volume: number;
  worker: WorkerShortDTO | null;
  workType: WorkTypeShortDTO | null;

  constructor(completedWork: CompletedWork) {
    this.id = completedWork.id;
    this.volume = Number(completedWork.volume);
    this.worker = completedWork.worker ? new WorkerShortDTO(completedWork.worker) : null;
    this.workType = completedWork.workType ? new WorkTypeShortDTO(completedWork.workType) : null;
  }
}
