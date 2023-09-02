import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { VariantCategoryEntity } from 'src/model/variant-category.entity';
import {
  dto2entity,
  getConditionsFromPagingRequest,
  PagingResponse,
} from 'src/utils/dto';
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
    const entity = new VariantCategoryEntity();
    dto2entity(dto, entity);

    await this.variantCategoryRepository.save(entity);
    return new VariantCategoryDto(entity);
  }

  async read(
    dto: GetVariantCategoryDto,
  ): Promise<PagingResponse<VariantCategoryDto>> {
    const { where, orderField, orderSort, offset, limit, page } =
      getConditionsFromPagingRequest(dto);

    const list = await this.variantCategoryRepository.find({
      where: where,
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
      totalItem: totalItem,
      totalPage: totalPage,
      currentPage: page,
    };

    return out;
  }

  async update(
    id: string,
    dto: PutVariantCategoryDto,
  ): Promise<VariantCategoryDto> {
    const variantCategory = new VariantCategoryEntity();
    dto2entity(dto, variantCategory);

    await this.variantCategoryRepository.update(id, variantCategory);
    return await this.findOneById(id);
  }
}
