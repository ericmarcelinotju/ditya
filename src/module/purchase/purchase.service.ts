import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { getConditionsFromPagingRequest, PagingResponse } from 'src/utils/dto';
import { PurchaseEntity } from 'src/model/purchase.entity';
import {
  dto2entity,
  GetPurchaseDto,
  PostPurchaseDto,
  PurchaseDto,
  PutPurchaseDto,
} from 'src/dto/purchase.dto';
import { PurchaseProductEntity } from 'src/model/purchase-product.entity';
import { ProductEntity } from 'src/model/product.entity';
import Decimal from 'decimal.js';

@Injectable()
export class PurchaseService {
  constructor(
    private dataSource: DataSource,
    @InjectRepository(PurchaseEntity)
    private purchaseRepository: Repository<PurchaseEntity>,
    @InjectRepository(ProductEntity)
    private productRepository: Repository<ProductEntity>,
  ) {}

  async findOneById(id: string): Promise<PurchaseDto> {
    const entity = await this.purchaseRepository.findOneOrFail({
      where: { id },
      relations: ['purchaseProducts', 'purchaseProducts.product'],
    });
    return new PurchaseDto(entity);
  }

  async remove(id: string): Promise<void> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      await queryRunner.manager.softDelete(PurchaseEntity, id);
      const entity = await this.purchaseRepository.findOneOrFail({
        where: { id },
        relations: ['purchaseProducts', 'purchaseProducts.product'],
      });
      for (let i = 0; i < entity.purchaseProducts.length; i++) {
        const productEntity = await this.productRepository.findOneOrFail({
          where: { id: entity.purchaseProducts[i].product.id },
        });
        productEntity.stock -= entity.purchaseProducts[i].quantity;
        await queryRunner.manager.update(
          ProductEntity,
          productEntity.id,
          productEntity,
        );
        await queryRunner.manager.softDelete(
          PurchaseProductEntity,
          entity.purchaseProducts[i].id,
        );
      }

      await queryRunner.commitTransaction();
      return;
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

  async create(dto: PostPurchaseDto): Promise<PurchaseDto> {
    const entity = dto2entity(dto);
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();

    await queryRunner.startTransaction();

    try {
      await queryRunner.manager.save(entity);
      const purchaseProducts = [];
      for (let i = 0; i < dto.purchaseProducts.length; i++) {
        const purchaseProductEntity = new PurchaseProductEntity();
        const productEntity = await this.productRepository.findOneOrFail({
          where: { id: dto.purchaseProducts[i].productId },
        });
        purchaseProductEntity.price = new Decimal(
          dto.purchaseProducts[i].price,
        );
        purchaseProductEntity.quantity = dto.purchaseProducts[i].quantity;
        purchaseProductEntity.product = productEntity;
        purchaseProductEntity.purchase = entity;
        productEntity.stock += dto.purchaseProducts[i].quantity;
        await queryRunner.manager.update(
          ProductEntity,
          productEntity.id,
          productEntity,
        );
        purchaseProducts.push(purchaseProductEntity);
      }

      await queryRunner.manager.save(purchaseProducts);
      await queryRunner.commitTransaction();
      return;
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
  async read(dto: GetPurchaseDto): Promise<PagingResponse<PurchaseDto>> {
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

    const entities: PurchaseDto[] = [];
    for (let i = 0; i < list.length; i++) {
      const entity = list[i];
      entities.push(new PurchaseDto(entity));
    }

    const totalItem = await this.purchaseRepository.count({ where });
    const totalPage = Math.ceil(totalItem / limit);
    const out = {
      data: entities,
      totalItem: totalItem,
      totalPage: totalPage,
      currentPage: page,
    };

    return out;
  }

  async update(id: string, dto: PutPurchaseDto): Promise<PurchaseDto> {
    const entity = dto2entity(dto);

    await this.purchaseRepository.update(id, entity);
    return await this.findOneById(id);
  }
}
