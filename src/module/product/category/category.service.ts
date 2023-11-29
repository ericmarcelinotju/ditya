import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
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
import { VariantEntity } from 'src/model/variant.entity';
import { ProductTierEntity } from 'src/model/product-tier.entity';
import Decimal from 'decimal.js';

@Injectable()
export class ProductCategoryService {
  constructor(
    private dataSource: DataSource,
    @InjectRepository(ProductCategoryEntity)
    private productCategoryRepository: Repository<ProductCategoryEntity>,
    @InjectRepository(ProductEntity)
    private productRepository: Repository<ProductEntity>,
    @InjectRepository(VariantEntity)
    private variantRepository: Repository<VariantEntity>,
  ) {}

  async findOneById(id: string): Promise<ProductCategoryDto> {
    const entity = await this.productCategoryRepository.findOneByOrFail({ id });
    return new ProductCategoryDto(entity);
  }

  async remove(id: string): Promise<void> {
    await this.productCategoryRepository.softDelete(id);
  }

  async create(dto: PostProductCategoryDto): Promise<any> {
    const queryRunner = this.dataSource.createQueryRunner();

    await queryRunner.connect();
    await queryRunner.startTransaction();
    const entity = await dto2entity(dto);
    try {
      await queryRunner.manager.save(entity);
      const products = [];
      for (let i = 0; i < dto.variants.length; i++) {
        const productEntity = new ProductEntity();
        let code = dto.code;
        const variants = [];
        for (let j = 0; j < dto.variants[i].length; j++) {
          const variantEntity = await this.variantRepository.findOneOrFail({
            where: { id: dto.variants[i][j].id },
          });
          code = code.concat(variantEntity.code);
          variants.push(variantEntity);
        }
        productEntity.code = code;
        productEntity.name = dto.name;
        productEntity.cost = dto.cost;
        productEntity.price = dto.price;
        productEntity.stock = dto.stock;
        productEntity.category = entity;
        productEntity.variants = variants;
        if (dto.hsCode) productEntity.hsCode = dto.hsCode;
        if (dto.bmTariff) productEntity.bmTariff = new Decimal(dto.bmTariff);
        if (dto.rateCOGS) productEntity.rateCOGS = new Decimal(dto.rateCOGS);
        if (dto.insurance) productEntity.insurance = dto.insurance;
        if (dto.freight) productEntity.freight = dto.freight;
        if (dto.bmDuty) productEntity.bmDuty = dto.bmDuty;
        if (dto.ppn) productEntity.ppn = dto.ppn;
        if (dto.pph22) productEntity.pph22 = dto.pph22;
        if (dto.repack) productEntity.repack = dto.repack;
        if (dto.others) productEntity.others = dto.others;
        if (dto.subTotal) productEntity.subTotal = dto.subTotal;
        if (dto.cogs) productEntity.cogs = dto.cogs;
        if (dto.sellPrice) productEntity.sellPrice = dto.sellPrice;
        if (dto.publishPrice) productEntity.publishPrice = dto.publishPrice;
        if (dto.tiers) {
          const tiers = [];
          dto.tiers.forEach((tier) => {
            const productTier = new ProductTierEntity();
            productTier.discRate = new Decimal(tier.discRate);
            productTier.moq = tier.moq;
            productTier.name = tier.name;
            productTier.price = new Decimal(tier.price);
            productTier.type = tier.type;
            tiers.push(productTier);
          });
          productEntity.tiers = tiers;
          await queryRunner.manager.save(tiers);
        }
        products.push(productEntity);
      }

      await queryRunner.manager.save(products);
      await queryRunner.commitTransaction();
      return true;
    } catch (err) {
      // since we have errors lets rollback the changes we made
      console.log(err);
      await queryRunner.rollbackTransaction();
      await queryRunner.release();
      throw err;
    } finally {
      // you need to release a queryRunner which was manually instantiated
      await queryRunner.release();
    }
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
    const productCategory = await dto2entity(dto);

    await this.productCategoryRepository.update(id, productCategory);
    return await this.findOneById(id);
  }
}
