import { Transform } from 'class-transformer';
import { IsEmail } from 'class-validator';
import { trimLower } from '../../common/utils/transforms.js';

/** The applicant proves ownership of a reference with the email they applied with */
export class ApplicationStatusQueryDto {
  @Transform(trimLower)
  @IsEmail()
  email: string;
}
