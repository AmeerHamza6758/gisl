import { Transform } from 'class-transformer';
import {
  ArrayUnique,
  Equals,
  IsArray,
  IsDateString,
  IsEmail,
  IsEnum,
  IsIn,
  IsNotEmpty,
  IsOptional,
  IsString,
  Length,
  Matches,
  MaxLength,
} from 'class-validator';
import { COUNTRY_CODES } from '../../countries/countries.data.js';
import { toBoolean, trim, trimLower, trimUpper } from '../../common/utils/transforms.js';
import { ContributionArea, ForumModule, Gender } from '../entities/application.entity.js';

export const ANSWER_MIN_LENGTH = 50;
export const ANSWER_MAX_LENGTH = 2000;

export class CreateApplicationDto {
  @Transform(trimLower)
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  packageSlug: string;

  @Transform(trim)
  @IsString()
  @Length(1, 60)
  firstName: string;

  @Transform(trim)
  @IsString()
  @Length(1, 60)
  lastName: string;

  @Transform(trimLower)
  @IsEmail()
  @MaxLength(254)
  email: string;

  @Transform(trim)
  @IsOptional()
  @Matches(/^\+\d{1,4}$/, { message: 'phoneCode must look like +44' })
  phoneCode?: string;

  @Transform(trim)
  @Matches(/^(\+)?[0-9][0-9\s-]{4,24}$/, {
    message: 'phoneNumber must contain 5–24 digits (e.g. +1 555-0123 or national number)',
  })
  phoneNumber: string;

  @IsDateString({ strict: true })
  @Matches(/^\d{4}-\d{2}-\d{2}$/, { message: 'dateOfBirth must be in YYYY-MM-DD format' })
  dateOfBirth: string;

  @Transform(trimUpper)
  @IsIn([...COUNTRY_CODES], { message: 'nationalityCode must be a valid ISO 3166-1 alpha-2 code' })
  nationalityCode: string;

  @Transform(trimUpper)
  @IsIn([...COUNTRY_CODES], { message: 'countryCode must be a valid ISO 3166-1 alpha-2 code' })
  countryCode: string;

  @IsEnum(Gender)
  gender: Gender;

  @Transform(trim)
  @IsOptional()
  @IsString()
  @Length(ANSWER_MIN_LENGTH, ANSWER_MAX_LENGTH)
  professionalIntro?: string;

  @Transform(trim)
  @IsOptional()
  @IsString()
  @Length(ANSWER_MIN_LENGTH, ANSWER_MAX_LENGTH)
  contributionPlan?: string;

  @IsOptional()
  @IsEnum(ForumModule)
  forumModule?: ForumModule;

  @Transform(({ obj, key }) => {
    const raw: unknown = (obj as Record<string, unknown>)[key];
    if (raw === undefined || raw === '') return undefined;
    return Array.isArray(raw) ? raw : [raw];
  })
  @IsOptional()
  @IsArray()
  @ArrayUnique()
  @IsEnum(ContributionArea, { each: true })
  contributionAreas?: ContributionArea[];

  @Transform(trim)
  @IsOptional()
  @IsString()
  @MaxLength(200)
  contributionOther?: string;

  @Transform(toBoolean)
  @Equals(true, { message: 'You must accept the Privacy Policy and Refund Policy' })
  consents: boolean;
}
