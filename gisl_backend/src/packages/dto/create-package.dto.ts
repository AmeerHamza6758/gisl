import { Transform } from 'class-transformer';
import {
  ArrayMaxSize,
  IsArray,
  IsBoolean,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  Length,
  Matches,
  MaxLength,
  Min,
} from 'class-validator';
import { emptyOrIntToNull, emptyToNull, trim, trimLower, trimUpper } from '../../common/utils/transforms.js';
import { PackageIconType } from '../entities/event-package.entity.js';

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export class CreatePackageDto {
  @Transform(trimLower)
  @IsOptional()
  @Matches(SLUG_PATTERN, { message: 'eventSlug must be lowercase letters, numbers and dashes' })
  @MaxLength(100)
  eventSlug?: string;

  @IsOptional()
  @IsInt()
  eventId?: number | null;

  @Transform(trimLower)

  @IsOptional()
  @Matches(SLUG_PATTERN, { message: 'slug must be lowercase letters, numbers and dashes' })
  @MaxLength(100)
  slug?: string;

  @Transform(trim)
  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  name: string;

  @Transform(trim)
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  badge: string;

  @Transform(emptyToNull)
  @IsOptional()
  @IsString()
  @MaxLength(100)
  subBadge?: string | null;

  @Transform(emptyOrIntToNull)
  @IsOptional()
  @IsInt()
  @Min(1)
  totalSeats?: number | null;

  @IsInt()
  @Min(0)
  price: number;

  @Transform(trimUpper)
  @IsString()
  @Length(3, 3)
  @IsOptional()
  currency?: string;

  @Transform(emptyToNull)
  @IsOptional()
  @IsString()
  @MaxLength(150)
  priceNote?: string | null;

  @Transform(emptyToNull)
  @IsOptional()
  @IsString()
  @MaxLength(1000)
  notice?: string | null;

  @IsArray()
  @ArrayMaxSize(30)
  @IsString({ each: true })
  @MaxLength(200, { each: true })
  @IsOptional()
  features?: string[];

  @IsEnum(PackageIconType)
  @IsOptional()
  iconType?: PackageIconType;

  @IsBoolean()
  @IsOptional()
  isFeatured?: boolean;

  @IsInt()
  @Min(0)
  @IsOptional()
  order?: number;

  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}
