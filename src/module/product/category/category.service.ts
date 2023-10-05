import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProductCategoryEntity } from 'src/model/product-category.entity';
import { getConditionsFromPagingRequest, PagingResponse } from 'src/utils/dto';
import {
  dto2entity,
  GetProductCategoryDto,
  PostProductCategoryDto,
  PutProductCategoryDto,
  ProductCategoryDto,
} from 'src/dto/product-category.dto';

import { ProductEntity } from 'src/model/product.entity';
import { ProductDto } from 'src/dto/product.dto';

@Injectable()
export class ProductCategoryService {
  constructor(
    @InjectRepository(ProductCategoryEntity)
    private productCategoryRepository: Repository<ProductCategoryEntity>,
    @InjectRepository(ProductEntity)
    private productRepository: Repository<ProductEntity>,
  ) {}

  async findOneById(id: string): Promise<ProductCategoryDto> {
    const entity = await this.productCategoryRepository.findOneBy({ id });
    return new ProductCategoryDto(entity);
  }

  async remove(id: string): Promise<void> {
    await this.productCategoryRepository.softDelete(id);
  }

  async create(dto: PostProductCategoryDto): Promise<ProductDto> {
    const entity = await dto2entity(dto);

    await this.productCategoryRepository.save(entity);

    const productEntity = new ProductEntity();
    productEntity.code = dto.code;
    productEntity.name = dto.name;
    productEntity.cost = dto.cost;
    productEntity.price = dto.price;
    productEntity.stock = dto.stock;
    productEntity.category = entity;

    await this.productRepository.save(productEntity);
    return new ProductDto(productEntity);
  }

  async read(
    dto: GetProductCategoryDto,
  ): Promise<PagingResponse<ProductCategoryDto>> {
    const { where, orderField, orderSort, offset, limit, page } =
      getConditionsFromPagingRequest(dto);

    const list = await this.productCategoryRepository.find({
      where: where,
      withDeleted: dto.isShowDeleted,
      order: { [orderField]: orderSort },
      skip: offset,
      take: limit,
    });

    const entities: ProductCategoryDto[] = [];
    for (let i = 0; i < list.length; i++) {
      const entity = list[i];
      entities.push(new ProductCategoryDto(entity));
    }

    const totalItem = await this.productCategoryRepository.count({ where });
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
    dto: PutProductCategoryDto,
  ): Promise<ProductCategoryDto> {
    const productCategory = await dto2entity(dto);

    await this.productCategoryRepository.update(id, productCategory);
    return await this.findOneById(id);
  }
}
