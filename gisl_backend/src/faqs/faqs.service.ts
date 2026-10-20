import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FindOptionsWhere, Repository } from 'typeorm';
import { CreateFaqDto } from './dto/create-faq.dto.js';
import { UpdateFaqDto } from './dto/update-faq.dto.js';
import { FaqEntity } from './entities/faq.entity.js';

@Injectable()
export class FaqsService {
  constructor(
    @InjectRepository(FaqEntity)
    private readonly faqRepository: Repository<FaqEntity>,
  ) {}

  async create(createFaqDto: CreateFaqDto): Promise<FaqEntity> {
    const faq = this.faqRepository.create(createFaqDto);
    return await this.faqRepository.save(faq);
  }

  async findAll(options?: { all?: boolean; category?: string }): Promise<FaqEntity[]> {
    const where: FindOptionsWhere<FaqEntity> = {};

    if (!options?.all) {
      where.isActive = true;
    }

    if (options?.category) {
      where.category = options.category;
    }

    return await this.faqRepository.find({
      where,
      order: {
        order: 'ASC',
        createdAt: 'DESC',
      },
    });
  }

  async findOne(id: number): Promise<FaqEntity> {
    const faq = await this.faqRepository.findOne({ where: { id } });

    if (!faq) {
      throw new NotFoundException(`FAQ with ID ${id} not found`);
    }

    return faq;
  }

  async update(id: number, updateFaqDto: UpdateFaqDto): Promise<FaqEntity> {
    const faq = await this.findOne(id);
    Object.assign(faq, updateFaqDto);
    return await this.faqRepository.save(faq);
  }

  async remove(id: number): Promise<{ message: string }> {
    const faq = await this.findOne(id);
    await this.faqRepository.remove(faq);
    return { message: `FAQ with ID ${id} deleted successfully` };
  }
}
