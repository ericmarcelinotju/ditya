import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { VariantCategoryEntity } from 'src/model/variant-category.entity';
import { getConditionsFromPagingRequest, PagingResponse } from 'src/utils/dto';
import {
  GetVariantCategoryDto,
  PostVariantCategoryDto,
  PutVariantCategoryDto,
  VariantCategoryDto,
} from 'src/dto/variant-category.dto';

@Injectable()
export class VariantCategoryService {
  constructor(
    @InjectRepository(VariantCategoryEntity)
    private variantCategoryRepository: Repository<VariantCategoryEntity>,
  ) {}

  async findOneById(id: string): Promise<VariantCategoryDto> {
    const entity = await this.variantCategoryRepository.findOneBy({ id });
    return new VariantCategoryDto(entity);
  }

  async remove(id: string): Promise<void> {
    await this.variantCategoryRepository.softDelete(id);
  }

  async create(dto: PostVariantCategoryDto): Promise<VariantCategoryDto> {
    const result = await this.variantCategoryRepository.save(dto);
    return new VariantCategoryDto(result);
  }

  async read(
    dto: GetVariantCategoryDto,
  ): Promise<PagingResponse<VariantCategoryDto>> {
    const { where, orderField, orderSort, offset, limit, page } =
      getConditionsFromPagingRequest(dto);

    const list = await this.variantCategoryRepository.find({
      where: where,
      relations: ['variants'],
      withDeleted: dto.isShowDeleted,
      order: { [orderField]: orderSort },
      skip: offset,
      take: limit,
    });

    const entities: VariantCategoryDto[] = [];
    for (let i = 0; i < list.length; i++) {
      const entity = list[i];
      entities.push(new VariantCategoryDto(entity));
    }

    const totalItem = await this.variantCategoryRepository.count({ where });
    const totalPage = Math.ceil(totalItem / limit);
    const out = {
      data: entities,
      total_item: totalItem,
      total_page: totalPage,
      current_page: page,
    };

    return out;
  }

  async update(
    id: string,
    dto: PutVariantCategoryDto,
  ): Promise<VariantCategoryDto> {
    await this.variantCategoryRepository.update(id, dto);
    return await this.findOneById(id);
  }
}
