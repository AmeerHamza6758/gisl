import { Transform } from 'class-transformer';
import {
  Equals,
  IsBoolean,
  IsDateString,
  IsEmail,
  IsEnum,
  IsIn,
  IsNotEmpty,
  IsString,
  Length,
  Matches,
  MaxLength,
} from 'class-validator';
import { COUNTRY_CODES } from '../../countries/countries.data.js';
import { toBoolean, trim, trimLower, trimUpper } from '../../common/utils/transforms.js';
import { ReferralSource } from '../entities/application.entity.js';

/**
 * Fields of the public apply form. Sent as multipart/form-data together with
 * the `cv` file, so every value arrives as a string and is normalised here.
 */
export class CreateApplicationDto {
  @Transform(trimLower)
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  packageSlug: string;

  @Transform(trim)
  @IsString()
  @Length(2, 120)
  fullName: string;

  @Transform(trimLower)
  @IsEmail()
  @MaxLength(254)
  email: string;

  @Transform(trim)
  @Matches(/^\+\d{1,4}$/, { message: 'phoneCode must look like +44' })
  phoneCode: string;

  @Transform(trim)
  @Matches(/^(\+)?[0-9][0-9\s-]{4,24}$/, {
    message: 'phoneNumber must contain 5–24 digits (e.g. +1 555-0123 or national number)',
  })
  phoneNumber: string;

  @Transform(trimUpper)
  @IsIn([...COUNTRY_CODES], { message: 'countryCode must be a valid ISO 3166-1 alpha-2 code' })
  countryCode: string;

  /** YYYY-MM-DD */
  @IsDateString({ strict: true })
  @Matches(/^\d{4}-\d{2}-\d{2}$/, { message: 'dateOfBirth must be in YYYY-MM-DD format' })
  dateOfBirth: string;

  @Transform(trim)
  @IsString()
  @Length(2, 150)
  educationOrJob: string;

  @Transform(trim)
  @IsString()
  @Length(2, 200)
  organization: string;

  @Transform(trim)
  @IsString()
  @Length(20, 2000)
  motivation: string;

  @IsEnum(ReferralSource)
  referralSource: ReferralSource;

  @Transform(toBoolean)
  @IsBoolean()
  @Equals(true, { message: 'You must accept the Privacy Policy' })
  privacyAccepted: boolean;
}
