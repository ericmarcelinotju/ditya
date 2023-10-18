import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { getConditionsFromPagingRequest, PagingResponse } from 'src/utils/dto';
import { VariantEntity } from 'src/model/variant.entity';
import {
  dto2entity,
  GetVariantDto,
  PostVariantDto,
  PutVariantDto,
  VariantDto,
} from 'src/dto/variant.dto';

@Injectable()
export class VariantService {
  constructor(
    @InjectRepository(VariantEntity)
    private variantRepository: Repository<VariantEntity>,
  ) {}

  async findOneById(id: string): Promise<VariantDto> {
    const entity = await this.variantRepository.findOneOrFail({
      where: { id },
      relations: ['category'],
    });
    return new VariantDto(entity);
  }

  async remove(id: string): Promise<void> {
    await this.variantRepository.softDelete(id);
  }

  async create(dto: PostVariantDto): Promise<VariantDto> {
    const entity = await dto2entity(dto);

    await this.variantRepository.save(entity);
    return new VariantDto(entity);
  }

  async read(dto: GetVariantDto): Promise<PagingResponse<VariantDto>> {
    const { where, orderField, orderSort, offset, limit, page } =
      getConditionsFromPagingRequest(dto);

    const list = await this.variantRepository.find({
      where: where,
      relations: ['category'],
      withDeleted: dto.isShowDeleted,
      order: { [orderField]: orderSort },
      skip: offset,
      take: limit,
    });

    const entities: VariantDto[] = [];
    for (let i = 0; i < list.length; i++) {
      const entity = list[i];
      entities.push(new VariantDto(entity));
    }

    const totalItem = await this.variantRepository.count({ where });
    const totalPage = Math.ceil(totalItem / limit);
    const out = {
      data: entities,
      total_item: totalItem,
      total_page: totalPage,
      current_page: page,
    };

    return out;
  }

  async update(id: string, dto: PutVariantDto): Promise<VariantDto> {
    const entity = await dto2entity(dto);

    await this.variantRepository.update(id, entity);
    return await this.findOneById(id);
  }
}
