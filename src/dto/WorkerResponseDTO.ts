import { PaymentType, Position } from '../orm/entities/workers/types';
import { Worker } from '../orm/entities/workers/Worker';

import { WorkerShortDTO } from './WorkerShortDTO';
import { WorkTypeShortDTO } from './WorkTypeShortDTO';

type WorkerUser = {
  id: number;
  email: string;
  username: string;
};

type WorkerCompletedWork = {
  id: number;
  volume: number;
  workType: WorkTypeShortDTO | null;
};

export class WorkerResponseDTO {
  id: number;
  fullName: string;
  firstName: string;
  lastName: string;
  middleName: string | null;
  phoneNumber: string | null;
  position: Position;
  paymentType: PaymentType;
  rate: number;
  hireDate: string;
  terminationDate: string | null;
  isActive: boolean;
  user: WorkerUser | null;
  completedWorks: WorkerCompletedWork[];

  constructor(worker: Worker) {
    this.id = worker.id;
    this.fullName = WorkerShortDTO.getFullName(worker);
    this.firstName = worker.firstName;
    this.lastName = worker.lastName;
    this.middleName = worker.middleName ?? null;
    this.phoneNumber = worker.phoneNumber ?? null;
    this.position = worker.position;
    this.paymentType = worker.paymentType;
    this.rate = Number(worker.rate);
    this.hireDate = worker.hireDate;
    this.terminationDate = worker.terminationDate ?? null;
    this.isActive = !worker.terminationDate;
    this.user = worker.user ? { id: worker.user.id, email: worker.user.email, username: worker.user.username } : null;
    this.completedWorks = (worker.completedWorks ?? []).map((completedWork) => ({
      id: completedWork.id,
      volume: Number(completedWork.volume),
      workType: completedWork.workType ? new WorkTypeShortDTO(completedWork.workType) : null,
    }));
  }
}
