import { Transform } from 'class-transformer';
import {
  IsEmail,
  IsEnum,
  IsIn,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';
import { COUNTRY_CODES } from '../../countries/countries.data.js';
import { EnquiryReason } from '../entities/contact-enquiry.entity.js';

const trim = ({ value }: { value: unknown }) =>
  typeof value === 'string' ? value.trim() : value;

export class CreateContactEnquiryDto {
  @Transform(trim)
  @IsString()
  @IsNotEmpty()
  @MinLength(2)
  @MaxLength(120)
  fullName: string;

  @Transform(({ value }) =>
    typeof value === 'string' ? value.trim().toLowerCase() : value,
  )
  @IsEmail()
  @MaxLength(254)
  email: string;

  @Transform(({ value }) =>
    typeof value === 'string' ? value.trim().toUpperCase() : value,
  )
  @IsIn([...COUNTRY_CODES], { message: 'countryCode must be a valid ISO 3166-1 alpha-2 code' })
  countryCode: string;

  @IsEnum(EnquiryReason)
  reason: EnquiryReason;

  @IsOptional()
  @Transform(trim)
  @IsString()
  @MaxLength(200)
  subject?: string;

  @Transform(trim)
  @IsString()
  @MinLength(10)
  @MaxLength(5000)
  message: string;
}
