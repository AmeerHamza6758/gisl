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
import { trim, trimLower, trimUpper } from '../../common/utils/transforms.js';
import { PackageIconType } from '../entities/event-package.entity.js';

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export class CreatePackageDto {
  @Transform(trimLower)
  @Matches(SLUG_PATTERN, { message: 'eventSlug must be lowercase letters, numbers and dashes' })
  @MaxLength(100)
  eventSlug: string;

  @Transform(trimLower)
  @Matches(SLUG_PATTERN, { message: 'slug must be lowercase letters, numbers and dashes' })
  @MaxLength(100)
  slug: string;

  @Transform(trim)
  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  name: string;

  @Transform(trim)
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  shortName: string;

  @Transform(trim)
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  badge: string;

  @Transform(trim)
  @IsString()
  @IsOptional()
  @MaxLength(100)
  subBadge?: string;

  /** In cents: 1849 = $18.49 */
  @IsInt()
  @Min(0)
  price: number;

  @Transform(trimUpper)
  @IsString()
  @Length(3, 3)
  @IsOptional()
  currency?: string;

  @Transform(trim)
  @IsString()
  @IsOptional()
  @MaxLength(150)
  priceNote?: string;

  @Transform(trim)
  @IsString()
  @IsOptional()
  @MaxLength(1000)
  notice?: string;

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
