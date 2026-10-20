import {
  ConflictException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AdminRole, UserEntity } from '../auth/entities/user.entity.js';
import { HashingService } from '../common/services/hashing.service.js';
import { CreateBackupAdminDto } from './dto/create-backup-admin.dto.js';
import { UpdateBackupAdminDto } from './dto/update-backup-admin.dto.js';
import { UpdateBackupAdminStatusDto } from './dto/update-backup-admin-status.dto.js';
import { BackupAdminResponseDto } from './dto/backup-admin-response.dto.js';

@Injectable()
export class AdminService {
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
    private readonly hashingService: HashingService,
  ) {}

  async createBackupAdmin(dto: CreateBackupAdminDto): Promise<BackupAdminResponseDto> {
    const existingBackup = await this.userRepository.findOne({
      where: { role: AdminRole.ADMIN },
    });

    if (existingBackup) {
      throw new ConflictException(
        'A backup admin already exists. Only one backup admin is allowed. Please update or remove the existing one.',
      );
    }

    const email = dto.email.toLowerCase().trim();
    const existingEmail = await this.userRepository.findOne({ where: { email } });
    if (existingEmail) {
      throw new ConflictException('A user with this email already exists.');
    }

    const hashedPassword = await this.hashingService.hash(dto.password);

    const backupAdmin = this.userRepository.create({
      name: dto.name,
      email,
      password: hashedPassword,
      role: AdminRole.ADMIN,
      isActive: true,
    });

    const saved = await this.userRepository.save(backupAdmin);
    return this.sanitizeAdmin(saved);
  }

  async getBackupAdmin(): Promise<BackupAdminResponseDto> {
    const backupAdmin = await this.userRepository.findOne({
      where: { role: AdminRole.ADMIN },
    });

    if (!backupAdmin) {
      throw new NotFoundException('No backup admin currently configured.');
    }

    return this.sanitizeAdmin(backupAdmin);
  }

  async updateBackupAdminStatus(
    dto: UpdateBackupAdminStatusDto,
  ): Promise<{ message: string; backupAdmin: BackupAdminResponseDto }> {
    const backupAdmin = await this.userRepository.findOne({
      where: { role: AdminRole.ADMIN },
    });

    if (!backupAdmin) {
      throw new NotFoundException('No backup admin currently configured.');
    }

    backupAdmin.isActive = dto.isActive;
    const updated = await this.userRepository.save(backupAdmin);

    const action = dto.isActive ? 'activated' : 'deactivated';
    return {
      message: `Backup admin ${action} successfully`,
      backupAdmin: this.sanitizeAdmin(updated),
    };
  }

  async updateBackupAdmin(dto: UpdateBackupAdminDto): Promise<BackupAdminResponseDto> {
    const backupAdmin = await this.userRepository.findOne({
      where: { role: AdminRole.ADMIN },
    });

    if (!backupAdmin) {
      throw new NotFoundException('No backup admin currently configured.');
    }

    if (dto.email) {
      const email = dto.email.toLowerCase().trim();
      if (email !== backupAdmin.email) {
        const existingEmail = await this.userRepository.findOne({ where: { email } });
        if (existingEmail && existingEmail.id !== backupAdmin.id) {
          throw new ConflictException('A user with this email already exists.');
        }
        backupAdmin.email = email;
      }
    }

    if (dto.name) {
      backupAdmin.name = dto.name;
    }

    if (dto.password) {
      backupAdmin.password = await this.hashingService.hash(dto.password);
    }

    const updated = await this.userRepository.save(backupAdmin);
    return this.sanitizeAdmin(updated);
  }

  async deleteBackupAdmin(): Promise<{ message: string }> {
    const backupAdmin = await this.userRepository.findOne({
      where: { role: AdminRole.ADMIN },
    });

    if (!backupAdmin) {
      throw new NotFoundException('No backup admin currently configured.');
    }

    if (backupAdmin.role === AdminRole.SUPER_ADMIN) {
      throw new ForbiddenException('Cannot delete Super Admin account.');
    }

    await this.userRepository.remove(backupAdmin);
    return { message: 'Backup admin removed successfully' };
  }

  private sanitizeAdmin(user: UserEntity): BackupAdminResponseDto {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      isActive: user.isActive,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }
}
