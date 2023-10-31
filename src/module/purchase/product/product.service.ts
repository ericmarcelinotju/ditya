import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { getConditionsFromPagingRequest, PagingResponse } from 'src/utils/dto';
import { PurchaseProductEntity } from 'src/model/purchase-product.entity';
import {
  dto2entity,
  GetPurchaseProductDto,
  PostPurchaseProductDto,
  PurchaseProductDto,
  PutPurchaseProductDto,
} from 'src/dto/purchase-product.dto';

@Injectable()
export class PurchaseProductService {
  constructor(
    @InjectRepository(PurchaseProductEntity)
    private purchaseRepository: Repository<PurchaseProductEntity>,
  ) {}

  async findOneById(id: string): Promise<PurchaseProductDto> {
    const entity = await this.purchaseRepository.findOneOrFail({
      where: { id },
    });
    return new PurchaseProductDto(entity);
  }

  async remove(id: string): Promise<void> {
    await this.purchaseRepository.softDelete(id);
  }

  async create(dto: PostPurchaseProductDto): Promise<PurchaseProductDto> {
    const entity = dto2entity(dto);

    await this.purchaseRepository.save(entity);
    return new PurchaseProductDto(entity);
  }

  async read(
    dto: GetPurchaseProductDto,
  ): Promise<PagingResponse<PurchaseProductDto>> {
    const { where, orderField, orderSort, offset, limit, page } =
      getConditionsFromPagingRequest(dto);

    const list = await this.purchaseRepository.find({
      where: where,
      withDeleted: dto.isShowDeleted,
      order: {
        [orderField]: orderSort,
      },
      skip: offset,
      take: limit,
    });

    const entities: PurchaseProductDto[] = [];
    for (let i = 0; i < list.length; i++) {
      const entity = list[i];
      entities.push(new PurchaseProductDto(entity));
    }

    const totalItem = await this.purchaseRepository.count({ where });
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
    dto: PutPurchaseProductDto,
  ): Promise<PurchaseProductDto> {
    const entity = dto2entity(dto);

    await this.purchaseRepository.update(id, entity);
    return await this.findOneById(id);
  }
}
