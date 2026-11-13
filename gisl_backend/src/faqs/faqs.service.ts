import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FindOptionsWhere, Repository } from 'typeorm';
import { CreateFaqDto } from './dto/create-faq.dto.js';
import { UpdateFaqDto } from './dto/update-faq.dto.js';
import { FaqEntity } from './entities/faq.entity.js';

export interface QueryFaqsOptions {
  includeInactive?: boolean;
  allCategories?: boolean;
  eventId?: number;
}

@Injectable()
export class FaqsService {
  constructor(
    @InjectRepository(FaqEntity)
    private readonly faqRepository: Repository<FaqEntity>,
  ) {}

  async create(createFaqDto: CreateFaqDto): Promise<FaqEntity> {
    const eventId = createFaqDto.eventId ? Number(createFaqDto.eventId) : null;
    const faq = this.faqRepository.create({
      question: createFaqDto.question.trim(),
      answer: createFaqDto.answer.trim(),
      category: eventId ? 'EVENT' : 'GENERAL',
      eventId,
      order: createFaqDto.order ?? 0,
      isActive: createFaqDto.isActive ?? true,
    });
    return await this.faqRepository.save(faq);
  }

  async findAll(options?: QueryFaqsOptions): Promise<FaqEntity[]> {
    const where: FindOptionsWhere<FaqEntity> = {};

    if (!options?.includeInactive) {
      where.isActive = true;
    }

    if (options?.eventId) {
      where.eventId = options.eventId;
      where.category = 'EVENT';
    } else if (!options?.allCategories) {
      where.category = 'GENERAL';
    }

    return await this.faqRepository.find({
      where,
      relations: { event: true },
      order: {
        order: 'ASC',
        id: 'ASC',
      },
    });
  }

  async findOne(id: number): Promise<FaqEntity> {
    const faq = await this.faqRepository.findOne({
      where: { id },
      relations: { event: true },
    });

    if (!faq) {
      throw new NotFoundException(`FAQ with ID ${id} not found`);
    }

    return faq;
  }

  async update(id: number, updateFaqDto: UpdateFaqDto): Promise<FaqEntity> {
    const faq = await this.findOne(id);

    if (updateFaqDto.eventId !== undefined) {
      faq.eventId = updateFaqDto.eventId ? Number(updateFaqDto.eventId) : null;
      faq.category = faq.eventId ? 'EVENT' : 'GENERAL';
    }

    if (updateFaqDto.question !== undefined) {
      faq.question = updateFaqDto.question.trim();
    }

    if (updateFaqDto.answer !== undefined) {
      faq.answer = updateFaqDto.answer.trim();
    }

    if (updateFaqDto.order !== undefined) {
      faq.order = updateFaqDto.order;
    }

    if (updateFaqDto.isActive !== undefined) {
      faq.isActive = updateFaqDto.isActive;
    }

    return await this.faqRepository.save(faq);
  }

  async remove(id: number): Promise<{ message: string }> {
    const faq = await this.findOne(id);
    await this.faqRepository.remove(faq);
    return { message: `FAQ with ID ${id} deleted successfully` };
  }
}
