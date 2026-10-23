import { Transform } from 'class-transformer';
import { IsEnum, IsInt, IsOptional, IsString, Length, MaxLength, Min } from 'class-validator';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto.js';
import { trim, trimLower, trimUpper } from '../../common/utils/transforms.js';
import { ApplicationStatus, PaymentStatus } from '../entities/application.entity.js';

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

  @IsEnum(ApplicationStatus)
  @IsOptional()
  status?: ApplicationStatus;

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
}
