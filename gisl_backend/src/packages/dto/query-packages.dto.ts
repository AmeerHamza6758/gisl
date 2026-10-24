import { Transform, Type } from 'class-transformer';
import { IsInt, IsOptional, IsString, MaxLength } from 'class-validator';
import { trimLower } from '../../common/utils/transforms.js';

export class QueryPackagesDto {
  /** Optional event slug filter, e.g. `wsf-2027` */
  @Transform(trimLower)
  @IsOptional()
  @IsString()
  @MaxLength(100)
  event?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  eventId?: number;
}

