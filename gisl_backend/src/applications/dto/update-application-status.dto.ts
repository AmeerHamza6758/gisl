import { Transform } from 'class-transformer';
import { IsIn, IsOptional, IsString } from 'class-validator';
import { ApplicationStatus } from '../entities/application.entity.js';

/** Review decisions an admin can make */
export const REVIEW_STATUSES = [
  ApplicationStatus.UNDER_REVIEW,
  ApplicationStatus.APPROVED,
  ApplicationStatus.REJECTED,
  ApplicationStatus.SUBMITTED,
  ApplicationStatus.CANCELLED,
  ApplicationStatus.REFUNDED,
] as const;

export class UpdateApplicationStatusDto {
  @Transform(({ value }) => {
    if (typeof value !== 'string') return value;
    const lower = value.toLowerCase().trim();
    // Older admin builds sent "paid" for the submitted state
    if (lower === 'paid') return ApplicationStatus.SUBMITTED;
    if (lower === 'accepted') return ApplicationStatus.APPROVED;
    return lower;
  })
  @IsIn(REVIEW_STATUSES, {
    message: `status must be one of: ${REVIEW_STATUSES.join(', ')}`,
  })
  status: (typeof REVIEW_STATUSES)[number];

  @IsOptional()
  @IsString()
  note?: string;
}
