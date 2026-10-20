import { IsBoolean, IsNotEmpty } from 'class-validator';

export class UpdateBackupAdminStatusDto {
  @IsBoolean()
  @IsNotEmpty()
  isActive: boolean;
}
