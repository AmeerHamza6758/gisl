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

  /** Create a new sub-admin */
  async createBackupAdmin(dto: CreateBackupAdminDto): Promise<BackupAdminResponseDto> {
    const email = dto.email.toLowerCase().trim();
    const existingEmail = await this.userRepository.findOne({ where: { email } });
    if (existingEmail) {
      throw new ConflictException('A user with this email already exists.');
    }

    const hashedPassword = await this.hashingService.hash(dto.password);

    // Determine status (1 = active, 0 = inactive)
    const isActive =
      dto.status !== undefined
        ? dto.status === 1
        : dto.isActive !== undefined
          ? Boolean(dto.isActive)
          : true;

    const backupAdmin = this.userRepository.create({
      name: dto.name.trim(),
      email,
      password: hashedPassword,
      role: AdminRole.ADMIN,
      isActive,
    });

    const saved = await this.userRepository.save(backupAdmin);
    return this.sanitizeAdmin(saved);
  }

  /** Get list of all sub-admins */
  async getBackupAdmins(): Promise<BackupAdminResponseDto[]> {
    const admins = await this.userRepository.find({
      where: { role: AdminRole.ADMIN },
      order: { createdAt: 'DESC' },
    });

    return admins.map((admin) => this.sanitizeAdmin(admin));
  }

  /** Get single sub-admin by ID */
  async getBackupAdminById(id: number): Promise<BackupAdminResponseDto> {
    const backupAdmin = await this.userRepository.findOne({
      where: { id, role: AdminRole.ADMIN },
    });

    if (!backupAdmin) {
      throw new NotFoundException(`Sub-admin with ID ${id} not found.`);
    }

    return this.sanitizeAdmin(backupAdmin);
  }

  /** Legacy: get first sub-admin */
  async getBackupAdmin(): Promise<BackupAdminResponseDto> {
    const backupAdmin = await this.userRepository.findOne({
      where: { role: AdminRole.ADMIN },
      order: { createdAt: 'DESC' },
    });

    if (!backupAdmin) {
      throw new NotFoundException('No sub-admin currently configured.');
    }

    return this.sanitizeAdmin(backupAdmin);
  }

  /** Update status of sub-admin by ID (status: 1 = Active, 0 = Inactive) */
  async updateBackupAdminStatus(
    id: number,
    dto: UpdateBackupAdminStatusDto,
  ): Promise<{ message: string; backupAdmin: BackupAdminResponseDto }> {
    const backupAdmin = await this.userRepository.findOne({
      where: { id, role: AdminRole.ADMIN },
    });

    if (!backupAdmin) {
      throw new NotFoundException(`Sub-admin with ID ${id} not found.`);
    }

    if (dto.status !== undefined) {
      backupAdmin.isActive = dto.status === 1;
    } else if (dto.isActive !== undefined) {
      backupAdmin.isActive = Boolean(dto.isActive);
    } else {
      backupAdmin.isActive = !backupAdmin.isActive;
    }

    const updated = await this.userRepository.save(backupAdmin);
    const statusText = updated.isActive ? 'activated (Status: 1)' : 'deactivated (Status: 0)';

    return {
      message: `Admin ${statusText} successfully`,
      backupAdmin: this.sanitizeAdmin(updated),
    };
  }

  /** Legacy: update status without ID */
  async updateBackupAdminStatusLegacy(
    dto: UpdateBackupAdminStatusDto,
  ): Promise<{ message: string; backupAdmin: BackupAdminResponseDto }> {
    const backupAdmin = await this.userRepository.findOne({
      where: { role: AdminRole.ADMIN },
      order: { createdAt: 'DESC' },
    });

    if (!backupAdmin) {
      throw new NotFoundException('No sub-admin currently configured.');
    }

    return this.updateBackupAdminStatus(backupAdmin.id, dto);
  }

  /** Update sub-admin details by ID */
  async updateBackupAdmin(
    id: number,
    dto: UpdateBackupAdminDto,
  ): Promise<BackupAdminResponseDto> {
    const backupAdmin = await this.userRepository.findOne({
      where: { id, role: AdminRole.ADMIN },
    });

    if (!backupAdmin) {
      throw new NotFoundException(`Sub-admin with ID ${id} not found.`);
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
      backupAdmin.name = dto.name.trim();
    }

    if (dto.password) {
      backupAdmin.password = await this.hashingService.hash(dto.password);
    }

    if (dto.status !== undefined) {
      backupAdmin.isActive = dto.status === 1;
    } else if (dto.isActive !== undefined) {
      backupAdmin.isActive = Boolean(dto.isActive);
    }

    const updated = await this.userRepository.save(backupAdmin);
    return this.sanitizeAdmin(updated);
  }

  /** Legacy: update sub-admin without ID */
  async updateBackupAdminLegacy(dto: UpdateBackupAdminDto): Promise<BackupAdminResponseDto> {
    const backupAdmin = await this.userRepository.findOne({
      where: { role: AdminRole.ADMIN },
      order: { createdAt: 'DESC' },
    });

    if (!backupAdmin) {
      throw new NotFoundException('No sub-admin currently configured.');
    }

    return this.updateBackupAdmin(backupAdmin.id, dto);
  }

  /** Delete sub-admin by ID */
  async deleteBackupAdmin(id: number): Promise<{ message: string }> {
    const backupAdmin = await this.userRepository.findOne({
      where: { id },
    });

    if (!backupAdmin) {
      throw new NotFoundException(`Admin with ID ${id} not found.`);
    }

    if (backupAdmin.role === AdminRole.SUPER_ADMIN) {
      throw new ForbiddenException('Cannot delete Super Admin account.');
    }

    await this.userRepository.remove(backupAdmin);
    return { message: 'Sub-admin removed successfully' };
  }

  /** Legacy: delete sub-admin without ID */
  async deleteBackupAdminLegacy(): Promise<{ message: string }> {
    const backupAdmin = await this.userRepository.findOne({
      where: { role: AdminRole.ADMIN },
      order: { createdAt: 'DESC' },
    });

    if (!backupAdmin) {
      throw new NotFoundException('No sub-admin currently configured.');
    }

    return this.deleteBackupAdmin(backupAdmin.id);
  }

  private sanitizeAdmin(user: UserEntity): BackupAdminResponseDto {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      isActive: user.isActive,
      status: user.isActive ? 1 : 0, // 1 = Active, 0 = Inactive
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }
}
