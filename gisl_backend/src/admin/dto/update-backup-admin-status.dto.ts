import { IsOptional } from 'class-validator';
import { Transform } from 'class-transformer';

export class UpdateBackupAdminStatusDto {
  /** Status: 1 = Active, 0 = Inactive */
  @IsOptional()
  @Transform(({ value }) => {
    if (value === 1 || value === '1' || value === true || value === 'true') return 1;
    if (value === 0 || value === '0' || value === false || value === 'false') return 0;
    return Number(value);
  })
  status?: number;

  @IsOptional()
  @Transform(({ value }) => {
    if (value === 1 || value === '1' || value === true || value === 'true') return true;
    if (value === 0 || value === '0' || value === false || value === 'false') return false;
    return Boolean(value);
  })
  isActive?: boolean;
}
