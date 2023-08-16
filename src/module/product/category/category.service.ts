import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProductCategoryEntity } from 'src/model/product-category.entity';
import {
  dto2entity,
  getConditionsFromPagingRequest,
  PagingResponse,
} from 'src/utils/dto';
import {
  GetProductCategoryDto,
  PostProductCategoryDto,
  PutProductCategoryDto,
  ProductCategoryDto,
} from 'src/dto/product-category.dto';

@Injectable()
export class ProductCategoryService {
  constructor(
    @InjectRepository(ProductCategoryEntity)
    private productCategoryRepository: Repository<ProductCategoryEntity>,
  ) {}

  async findOneById(id: string): Promise<ProductCategoryDto> {
    const entity = await this.productCategoryRepository.findOneBy({ id });
    return new ProductCategoryDto(entity);
  }

  async remove(id: string): Promise<void> {
    await this.productCategoryRepository.softDelete(id);
  }

  async create(dto: PostProductCategoryDto): Promise<ProductCategoryDto> {
    const entity = new ProductCategoryEntity();
    dto2entity(dto, entity);

    await this.productCategoryRepository.save(entity);
    return new ProductCategoryDto(entity);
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
      totalItem: totalItem,
      totalPage: totalPage,
      currentPage: page,
    };

    return out;
  }

  async update(
    id: string,
    dto: PutProductCategoryDto,
  ): Promise<ProductCategoryDto> {
    const productCategory = new ProductCategoryEntity();
    dto2entity(dto, productCategory);

    await this.productCategoryRepository.update(id, productCategory);
    return await this.findOneById(id);
  }
}
