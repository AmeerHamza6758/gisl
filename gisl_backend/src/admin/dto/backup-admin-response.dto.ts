import { AdminRole } from '../../auth/entities/user.entity.js';

export class BackupAdminResponseDto {
  id: number;
  name: string;
  email: string;
  role: AdminRole;
  isActive: boolean;
  status: number; // 1 = Active, 0 = Inactive
  createdAt: Date;
  updatedAt: Date;
}
