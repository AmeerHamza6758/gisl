import { IsIn } from 'class-validator';
import { ApplicationStatus } from '../entities/application.entity.js';

/** Review decisions an admin can make (PENDING_PAYMENT is only set by the system) */
export const REVIEW_STATUSES = [
  ApplicationStatus.SUBMITTED,
  ApplicationStatus.ACCEPTED,
  ApplicationStatus.REJECTED,
] as const;

export class UpdateApplicationStatusDto {
  @IsIn(REVIEW_STATUSES)
  status: (typeof REVIEW_STATUSES)[number];
}
