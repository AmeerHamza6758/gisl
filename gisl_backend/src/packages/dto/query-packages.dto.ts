import { Transform } from 'class-transformer';
import { IsNotEmpty, IsString, MaxLength } from 'class-validator';
import { trimLower } from '../../common/utils/transforms.js';

export class QueryPackagesDto {
  /** Event slug, e.g. `wsf-2027` */
  @Transform(trimLower)
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  event: string;
}
