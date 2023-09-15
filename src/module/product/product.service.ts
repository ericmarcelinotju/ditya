import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProductEntity } from 'src/model/product.entity';
import { getConditionsFromPagingRequest, PagingResponse } from 'src/utils/dto';
import {
  dto2entity,
  GetProductDto,
  PostProductDto,
  PutProductDto,
  ProductDto,
} from 'src/dto/product.dto';

@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(ProductEntity)
    private productRepository: Repository<ProductEntity>,
  ) {}

  async findOneById(id: string): Promise<ProductDto> {
    const entity = await this.productRepository.findOneOrFail({
      where: { id },
      relations: ['category'],
    });

    return new ProductDto(entity);
  }

  async remove(id: string): Promise<void> {
    await this.productRepository.softDelete(id);
  }

  async create(dto: PostProductDto): Promise<ProductDto> {
    const entity = dto2entity(dto);

    await this.productRepository.save(entity);
    return await this.findOneById(entity.id);
  }

  async read(dto: GetProductDto): Promise<PagingResponse<ProductDto>> {
    const { where, orderField, orderSort, offset, limit, page } =
      getConditionsFromPagingRequest(dto);

    const queryBuilder = this.productRepository
      .createQueryBuilder('product')
      .leftJoinAndSelect('product.category', 'category')
      .where(where)
      .orderBy(`product.${orderField}`, orderSort)
      .offset(offset)
      .limit(limit);

    if (dto.isShowDeleted) {
      queryBuilder.withDeleted();
    }
    if (dto.categoryCode) {
      queryBuilder.andWhere(`category.code = '${dto.categoryCode}'`);
    }

    const [list, totalItem] = await queryBuilder.getManyAndCount();

    const entities: ProductDto[] = [];
    for (let i = 0; i < list.length; i++) {
      const entity = list[i];
      entities.push(new ProductDto(entity));
    }

    const totalPage = Math.ceil(totalItem / limit);
    const out = {
      data: entities,
      total_item: totalItem,
      total_page: totalPage,
      current_page: page,
    };

    return out;
  }

  async update(id: string, dto: PutProductDto): Promise<ProductDto> {
    const entity = dto2entity(dto);

    entity.id = id;
    
    await this.productRepository.save(entity);

    return await this.findOneById(id);
  }
}
