import { OmitType, PartialType } from '@nestjs/swagger';
import { CreatePackageDto } from './create-package.dto.js';

/** A package can't be moved to another event */
export class UpdatePackageDto extends PartialType(
  OmitType(CreatePackageDto, ['eventSlug'] as const),
) {}
