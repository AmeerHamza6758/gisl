import { SetMetadata } from '@nestjs/common';
import { AdminRole } from '../../auth/entities/user.entity.js';

export const ROLES_KEY = 'roles';
export const Roles = (...roles: (AdminRole | string)[]) => SetMetadata(ROLES_KEY, roles);
