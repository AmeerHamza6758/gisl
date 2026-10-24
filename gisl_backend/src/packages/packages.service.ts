import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FindOptionsWhere, Repository } from 'typeorm';
import { isUniqueViolation } from '../common/utils/db-errors.js';
import { CreatePackageDto } from './dto/create-package.dto.js';
import { UpdatePackageDto } from './dto/update-package.dto.js';
import { EventPackageEntity } from './entities/event-package.entity.js';

import { EventEntity } from '../events/entities/event.entity.js';

const DISPLAY_ORDER = { order: 'ASC', id: 'ASC' } as const;

@Injectable()
export class PackagesService {
  constructor(
    @InjectRepository(EventPackageEntity)
    private readonly packageRepository: Repository<EventPackageEntity>,
    @InjectRepository(EventEntity)
    private readonly eventRepository: Repository<EventEntity>,
  ) {}

  /* ---------- Public ---------- */

  findPublic(eventSlug?: string, eventId?: number): Promise<EventPackageEntity[]> {
    if (eventId) {
      return this.packageRepository.find({
        where: { eventId, isActive: true },
        relations: { event: true },
        order: DISPLAY_ORDER,
      });
    }

    if (eventSlug) {
      const slug = eventSlug.toLowerCase();
      return this.packageRepository.find({
        where: [
          { eventSlug: slug, isActive: true },
          { event: { slug }, isActive: true },
        ],
        relations: { event: true },
        order: DISPLAY_ORDER,
      });
    }

    return this.packageRepository.find({
      where: { isActive: true },
      relations: { event: true },
      order: DISPLAY_ORDER,
    });
  }

  async findPublicBySlug(eventSlug: string | undefined, slug: string): Promise<EventPackageEntity> {
    const where: FindOptionsWhere<EventPackageEntity> = { slug, isActive: true };
    if (eventSlug) {
      where.eventSlug = eventSlug.toLowerCase();
    }
    const pkg = await this.packageRepository.findOne({
      where,
      relations: { event: true },
    });
    if (!pkg) {
      throw new NotFoundException(
        `Package "${slug}" not found${eventSlug ? ` for event "${eventSlug}"` : ''}`,
      );
    }
    return pkg;
  }

  /** Used by applications: the package must exist and be open for applications */
  async getPurchasable(eventSlug: string, slug: string): Promise<EventPackageEntity> {
    const pkg = await this.packageRepository.findOne({
      where: { eventSlug, slug },
      relations: { event: true },
    });
    if (!pkg) {
      throw new NotFoundException(`Package "${slug}" not found for event "${eventSlug}"`);
    }
    if (!pkg.isActive) {
      throw new BadRequestException('This package is no longer available');
    }
    return pkg;
  }

  /* ---------- Admin ---------- */

  findAll(eventSlug?: string): Promise<EventPackageEntity[]> {
    const where = eventSlug ? { eventSlug } : {};
    return this.packageRepository.find({
      where,
      relations: { event: true },
      order: DISPLAY_ORDER,
    });
  }

  async findOne(id: number): Promise<EventPackageEntity> {
    const pkg = await this.packageRepository.findOne({
      where: { id },
      relations: { event: true },
    });
    if (!pkg) {
      throw new NotFoundException(`Package with ID ${id} not found`);
    }
    return pkg;
  }

  async create(dto: CreatePackageDto): Promise<EventPackageEntity> {
    const slug =
      dto.slug?.trim() ||
      (dto.badge || dto.name)
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');

    let eventId = dto.eventId ?? null;
    let eventSlug = dto.eventSlug?.trim()?.toLowerCase() || '';

    if (eventSlug && !eventId) {
      const event = await this.eventRepository.findOne({ where: { slug: eventSlug } });
      if (event) {
        eventId = event.id;
      }
    } else if (eventId && !eventSlug) {
      const event = await this.eventRepository.findOne({ where: { id: eventId } });
      if (event) {
        eventSlug = event.slug;
      }
    }

    const pkg = this.packageRepository.create({
      ...dto,
      slug,
      eventSlug,
      eventId,
    });
    return this.saveOrConflict(pkg);
  }

  async update(id: number, dto: UpdatePackageDto): Promise<EventPackageEntity> {
    const pkg = await this.findOne(id);
    Object.assign(pkg, dto);

    if (dto.eventId !== undefined && dto.eventId !== null) {
      pkg.eventId = dto.eventId;
      const event = await this.eventRepository.findOne({ where: { id: dto.eventId } });
      if (event) {
        pkg.eventSlug = event.slug;
      }
    }

    return this.saveOrConflict(pkg);
  }

  async remove(id: number): Promise<{ message: string }> {
    const pkg = await this.findOne(id);
    await this.packageRepository.softDelete(pkg.id);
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
