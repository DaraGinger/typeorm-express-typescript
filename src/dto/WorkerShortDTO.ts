import { Position } from '../orm/entities/workers/types';
import { Worker } from '../orm/entities/workers/Worker';

export class WorkerShortDTO {
  id: number;
  fullName: string;
  position: Position;

  constructor(worker: Worker) {
    this.id = worker.id;
    this.fullName = WorkerShortDTO.getFullName(worker);
    this.position = worker.position;
  }

  static getFullName(worker: Worker): string {
    return [worker.lastName, worker.firstName, worker.middleName].filter(Boolean).join(' ');
  }
}
