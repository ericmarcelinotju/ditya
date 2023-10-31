import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProductTierEntity } from 'src/model/product-tier.entity';
import { getConditionsFromPagingRequest, PagingResponse } from 'src/utils/dto';
import { GetProductTierDto, ProductTierDto } from 'src/dto/product-tier.dto';

@Injectable()
export class ProductTierService {
  constructor(
    @InjectRepository(ProductTierEntity)
    private productTierRepository: Repository<ProductTierEntity>,
  ) {}

  async findOneById(id: string): Promise<ProductTierDto> {
    const entity = await this.productTierRepository.findOneOrFail({
      relations: ['product'],
      where: { id },
    });
    return new ProductTierDto(entity);
  }

  async read(dto: GetProductTierDto): Promise<PagingResponse<ProductTierDto>> {
    const { where, orderField, orderSort, offset, limit, page } =
      getConditionsFromPagingRequest(dto);

    if (dto.productId) {
      where.product = { id: dto.productId };
    }

    const list = await this.productTierRepository.find({
      relations: ['product'],
      where: where,
      withDeleted: dto.isShowDeleted,
      order: { [orderField]: orderSort },
      skip: offset,
      take: limit,
    });

    const entities: ProductTierDto[] = [];
    for (let i = 0; i < list.length; i++) {
      const entity = list[i];
      entities.push(new ProductTierDto(entity));
    }

    const totalItem = await this.productTierRepository.count({ where });
    const totalPage = Math.ceil(totalItem / limit);
    const out = {
      data: entities,
      total_item: totalItem,
      total_page: totalPage,
      current_page: page,
    };

    return out;
  }
}
