import { IsEnum, IsInt, IsOptional, Max, Min } from 'class-validator';
import {
  EnquiryReason,
  EnquiryStatus,
} from '../entities/contact-enquiry.entity.js';

export class QueryContactEnquiriesDto {
  @IsEnum(EnquiryStatus)
  @IsOptional()
  status?: EnquiryStatus;

  @IsEnum(EnquiryReason)
  @IsOptional()
  reason?: EnquiryReason;

  @IsInt()
  @Min(1)
  @IsOptional()
  page?: number = 1;

  @IsInt()
  @Min(1)
  @Max(100)
  @IsOptional()
  limit?: number = 20;
}
