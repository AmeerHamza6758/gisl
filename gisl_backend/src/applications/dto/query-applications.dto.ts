import { Transform } from 'class-transformer';
import { IsEnum, IsInt, IsOptional, IsString, Length, MaxLength, Min } from 'class-validator';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto.js';
import { trim, trimLower, trimUpper } from '../../common/utils/transforms.js';
import { ApplicationStatus } from '../entities/application.entity.js';
import { PaymentStatus } from '../../payments/entities/payment.entity.js';

export class QueryApplicationsDto extends PaginationQueryDto {
  @Transform(trimLower)
  @IsString()
  @IsOptional()
  @MaxLength(100)
  event?: string;

  @IsInt()
  @Min(1)
  @IsOptional()
  packageId?: number;

  @Transform(({ value }) => {
    if (typeof value !== 'string' || !value) return undefined;
    const lower = value.toLowerCase().trim();
    // "paid" was the old name of the submitted status
    if (lower === 'paid') return ApplicationStatus.SUBMITTED;
    if (lower === 'accepted') return ApplicationStatus.APPROVED;
    if (lower === 'unpaid') return ApplicationStatus.PENDING_PAYMENT;
    return lower;
  })
  @IsEnum(ApplicationStatus)
  @IsOptional()
  status?: ApplicationStatus;

  @Transform(({ value }) => {
    if (typeof value !== 'string' || !value) return undefined;
    const lower = value.toLowerCase().trim();
    if (lower === 'paid') return PaymentStatus.SUCCEEDED;
    if (lower === 'unpaid') return PaymentStatus.PENDING;
    return lower;
  })
  @IsEnum(PaymentStatus)
  @IsOptional()
  paymentStatus?: PaymentStatus;

  @Transform(trimUpper)
  @IsString()
  @Length(2, 2)
  @IsOptional()
  countryCode?: string;

  /** Matches name, email or reference */
  @Transform(trim)
  @IsString()
  @IsOptional()
  @MaxLength(100)
  search?: string;

  /** Filter by submission start date (YYYY-MM-DD or ISO) */
  @Transform(trim)
  @IsString()
  @IsOptional()
  startDate?: string;

  /** Filter by submission end date (YYYY-MM-DD or ISO) */
  @Transform(trim)
  @IsString()
  @IsOptional()
  endDate?: string;
}
