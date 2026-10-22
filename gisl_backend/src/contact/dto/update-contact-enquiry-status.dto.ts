import { IsEnum } from 'class-validator';
import { EnquiryStatus } from '../entities/contact-enquiry.entity.js';

export class UpdateContactEnquiryStatusDto {
  @IsEnum(EnquiryStatus)
  status: EnquiryStatus;
}
