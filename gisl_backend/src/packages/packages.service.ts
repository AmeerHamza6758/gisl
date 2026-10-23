import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { isForeignKeyViolation, isUniqueViolation } from '../common/utils/db-errors.js';
import { CreatePackageDto } from './dto/create-package.dto.js';
import { UpdatePackageDto } from './dto/update-package.dto.js';
import { EventPackageEntity } from './entities/event-package.entity.js';

const DISPLAY_ORDER = { order: 'ASC', id: 'ASC' } as const;

@Injectable()
export class PackagesService {
  constructor(
    @InjectRepository(EventPackageEntity)
    private readonly packageRepository: Repository<EventPackageEntity>,
  ) {}

  /* ---------- Public ---------- */

  findPublic(eventSlug: string): Promise<EventPackageEntity[]> {
    return this.packageRepository.find({
      where: { eventSlug, isActive: true },
      order: DISPLAY_ORDER,
    });
  }

  async findPublicBySlug(eventSlug: string, slug: string): Promise<EventPackageEntity> {
    const pkg = await this.packageRepository.findOne({
      where: { eventSlug, slug, isActive: true },
    });
    if (!pkg) {
      throw new NotFoundException(`Package "${slug}" not found for event "${eventSlug}"`);
    }
    return pkg;
  }

  /** Used by applications: the package must exist and be open for applications */
  async getPurchasable(eventSlug: string, slug: string): Promise<EventPackageEntity> {
    const pkg = await this.packageRepository.findOne({ where: { eventSlug, slug } });
    if (!pkg) {
      throw new NotFoundException(`Package "${slug}" not found for event "${eventSlug}"`);
    }
    if (!pkg.isActive) {
      throw new BadRequestException('This package is no longer available');
    }
    return pkg;
  }

  /* ---------- Admin ---------- */

  findAll(eventSlug: string): Promise<EventPackageEntity[]> {
    return this.packageRepository.find({ where: { eventSlug }, order: DISPLAY_ORDER });
  }

  async findOne(id: number): Promise<EventPackageEntity> {
    const pkg = await this.packageRepository.findOne({ where: { id } });
    if (!pkg) {
      throw new NotFoundException(`Package with ID ${id} not found`);
    }
    return pkg;
  }

  async create(dto: CreatePackageDto): Promise<EventPackageEntity> {
    const pkg = this.packageRepository.create(dto);
    return this.saveOrConflict(pkg);
  }

  async update(id: number, dto: UpdatePackageDto): Promise<EventPackageEntity> {
    const pkg = await this.findOne(id);
    Object.assign(pkg, dto);
    return this.saveOrConflict(pkg);
  }

  async remove(id: number): Promise<{ message: string }> {
    const pkg = await this.findOne(id);
    try {
      await this.packageRepository.remove(pkg);
    } catch (error) {
      // applications.packageId references this row (ON DELETE RESTRICT)
      if (isForeignKeyViolation(error)) {
        throw new ConflictException(
          'This package has applications and cannot be deleted. Deactivate it instead.',
        );
      }
      throw error;
    }
    return { message: `Package with ID ${id} deleted successfully` };
  }

  private async saveOrConflict(pkg: EventPackageEntity): Promise<EventPackageEntity> {
    try {
      return await this.packageRepository.save(pkg);
    } catch (error) {
      if (isUniqueViolation(error)) {
        throw new ConflictException(
          `A package with slug "${pkg.slug}" already exists for this event`,
        );
      }
      throw error;
    }
  }
}
