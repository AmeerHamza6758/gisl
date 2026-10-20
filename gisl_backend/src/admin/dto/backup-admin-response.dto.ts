import { AdminRole } from '../../auth/entities/user.entity.js';

export class BackupAdminResponseDto {
  id: number;
  name: string;
  email: string;
  role: AdminRole;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}
