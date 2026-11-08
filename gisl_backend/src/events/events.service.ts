import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Not, Repository } from 'typeorm';
import { CreateEventDto } from './dto/create-event.dto.js';
import { QueryEventsDto } from './dto/query-events.dto.js';
import { UpdateEventDto } from './dto/update-event.dto.js';
import { EventEntity, EventStatus } from './entities/event.entity.js';
import { EventPackageEntity } from '../packages/entities/event-package.entity.js';

function generateSlug(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

@Injectable()
export class EventsService {
  constructor(
    @InjectRepository(EventEntity)
    private readonly eventRepo: Repository<EventEntity>,
  ) { }

  async findPublic(): Promise<EventEntity[]> {
    return this.eventRepo.find({
      where: { status: EventStatus.PUBLISHED },
      order: { startDate: 'ASC' },
    });
  }

  async findPublicBySlug(slug: string): Promise<EventEntity> {
    const event = await this.eventRepo.findOne({
      where: { slug: slug.toLowerCase(), status: Not(EventStatus.DRAFT) },
      relations: {
        packages: true,
        faqs: true,
      },
    });
    if (!event) {
      throw new NotFoundException(`Event "${slug}" not found`);
    }
    if (event.packages) {
      event.packages.sort((a, b) => a.order - b.order || a.id - b.id);
    }
    if (event.faqs) {
      event.faqs = event.faqs
        .filter((f) => f.isActive)
        .sort((a, b) => a.order - b.order);
    }
    return event;
  }

  async findFeatured(): Promise<EventEntity | null> {
    let featured = await this.eventRepo.findOne({
      where: { isFeatured: true, status: EventStatus.PUBLISHED },
      relations: { packages: true },
      order: { startDate: 'ASC' },
    });
    if (!featured) {
      featured = await this.eventRepo.findOne({
        where: { isFeatured: true, status: Not(EventStatus.DRAFT) },
        relations: { packages: true },
        order: { startDate: 'ASC' },
      });
    }
    if (!featured) {
      featured = await this.eventRepo.findOne({
        where: { status: EventStatus.PUBLISHED },
        relations: { packages: true },
        order: { startDate: 'ASC' },
      });
    }
    if (!featured) {
      featured = await this.eventRepo.findOne({
        where: { status: Not(EventStatus.DRAFT) },
        relations: { packages: true },
        order: { id: 'ASC' },
      });
    }

    if (featured) {
      if (!featured.packages || featured.packages.length === 0) {
        featured.packages = await this.eventRepo.manager.find(EventPackageEntity, {
          where: [
            { eventId: featured.id, isActive: true },
            { eventSlug: featured.slug.toLowerCase(), isActive: true },
          ],
          order: { order: 'ASC', id: 'ASC' },
        });
      } else {
        featured.packages = featured.packages
          .filter((p) => p.isActive)
          .sort((a, b) => a.order - b.order || a.id - b.id);
      }
    }

    return featured;
  }

  async findAll(query: QueryEventsDto = {}): Promise<EventEntity[]> {
    const qb = this.eventRepo
      .createQueryBuilder('e')
      .leftJoinAndSelect('e.packages', 'packages')
      .leftJoinAndSelect('e.faqs', 'faqs');

    if (query.status) {
      qb.andWhere('e.status = :status', { status: query.status });
    }

    if (query.isFeatured !== undefined) {
      qb.andWhere('e.isFeatured = :isFeatured', { isFeatured: query.isFeatured });
    }

    if (query.search?.trim()) {
      qb.andWhere(
        '(LOWER(e.name) LIKE :q OR LOWER(e.shortName) LIKE :q OR LOWER(e.hostCity) LIKE :q OR LOWER(e.hostCountry) LIKE :q)',
        { q: `%${query.search.trim().toLowerCase()}%` },
      );
    }

    qb.orderBy('e.startDate', 'ASC');
    return qb.getMany();
  }

  async findOne(id: number): Promise<EventEntity> {
    const event = await this.eventRepo.findOne({
      where: { id },
      relations: {
        packages: true,
        faqs: true,
      },
    });
    if (!event) {
      throw new NotFoundException(`Event #${id} not found`);
    }
    if (event.packages) {
      event.packages.sort((a, b) => a.order - b.order || a.id - b.id);
    }
    return event;
  }

  async create(dto: CreateEventDto): Promise<EventEntity> {
    const slug = dto.slug?.trim() ? generateSlug(dto.slug) : generateSlug(dto.shortName || dto.name);

    const exists = await this.eventRepo.findOne({ where: { slug } });
    if (exists) {
      throw new ConflictException(`An event with slug "${slug}" already exists`);
    }

    const event = this.eventRepo.create({
      ...dto,
      slug,
      status: dto.status ?? EventStatus.DRAFT,
      isActive: dto.isActive ?? true,
      isFeatured: dto.isFeatured ?? false,
      applicationDeadline: new Date(dto.applicationDeadline),
    });

    return this.eventRepo.save(event);
  }

  /** Admin: updates an existing event */
  async update(id: number, dto: UpdateEventDto): Promise<EventEntity> {
    const event = await this.findOne(id);

    if (dto.slug && dto.slug !== event.slug) {
      const cleanSlug = generateSlug(dto.slug);
      const exists = await this.eventRepo.findOne({ where: { slug: cleanSlug } });
      if (exists && exists.id !== id) {
        throw new ConflictException(`An event with slug "${cleanSlug}" already exists`);
      }
      event.slug = cleanSlug;
    }

    if (dto.name !== undefined) event.name = dto.name;
    if (dto.shortName !== undefined) event.shortName = dto.shortName;
    if (dto.description !== undefined) event.description = dto.description;
    if (dto.logoUrl !== undefined) event.logoUrl = dto.logoUrl;
    if (dto.status !== undefined) event.status = dto.status;
    if (dto.isActive !== undefined) event.isActive = dto.isActive;
    if (dto.isFeatured !== undefined) event.isFeatured = dto.isFeatured;
    if (dto.hostCountry !== undefined) event.hostCountry = dto.hostCountry;
    if (dto.hostCity !== undefined) event.hostCity = dto.hostCity;
    if (dto.startDate !== undefined) event.startDate = dto.startDate;
    if (dto.endDate !== undefined) event.endDate = dto.endDate;
    if (dto.applicationDeadline !== undefined) {
      event.applicationDeadline = new Date(dto.applicationDeadline);
    }
    if (dto.resultsNotice !== undefined) event.resultsNotice = dto.resultsNotice;

    return this.eventRepo.save(event);
  }

  async remove(id: number): Promise<{ success: boolean }> {
    const event = await this.findOne(id);
    await this.eventRepo.softDelete(event.id);
    return { success: true };
  }
}
