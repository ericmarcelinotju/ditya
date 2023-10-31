import { Injectable, Module } from '@nestjs/common';
import { InjectRepository, TypeOrmModule } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PurchaseEntity } from 'src/model/purchase.entity';
import * as dateUtils from 'src/utils/date';
import { purchases } from './data';
import { PurchaseProductEntity } from 'src/model/purchase-product.entity';
import { ProductEntity } from 'src/model/product.entity';
import Decimal from 'decimal.js';
import { ProductTierEntity } from 'src/model/product-tier.entity';
import { ProductCategoryEntity } from 'src/model/product-category.entity';
import { VariantEntity } from 'src/model/variant.entity';
import { VariantCategoryEntity } from 'src/model/variant-category.entity';

/**
 * Service dealing with purchase based operations.
 *
 * @class
 */
@Injectable()
export class PurchaseSeederService {
  /**
   * Create an instance of class.
   *
   * @constructs
   *
   * @param {Repository<PurchaseEntity>} purchaseRepository
   * @param {Repository<ProductEntity>} productRepository
   *
   */
  constructor(
    @InjectRepository(PurchaseEntity)
    private readonly purchaseRepository: Repository<PurchaseEntity>,
    @InjectRepository(ProductEntity)
    private readonly productRepository: Repository<ProductEntity>,
  ) {}
  /**
   * Seed all purchases.
   *
   * @function
   */
  create(): Array<Promise<PurchaseEntity>> {
    return purchases.map(async (purchase) => {
      return await this.purchaseRepository
        .findOneBy({ code: purchase.code })
        .then(async (dbPurchase) => {
          // We check if a purchase already exists.
          // If it does don't create a new one.
          if (dbPurchase) {
            return Promise.resolve(null);
          }

          const entity = new PurchaseEntity();

          entity.code = purchase.code;
          entity.vendor = purchase.vendor;
          entity.date = dateUtils.toDate(purchase.date, 'DD MMMM YYYY');

          entity.purchaseProducts = await Promise.all(
            purchase.purchaseProducts.map(async (purchaseProduct) => {
              const purchaseProductEntity = new PurchaseProductEntity();

              const product = await this.productRepository.findOneBy({
                code: purchaseProduct.productCode,
              });
              purchaseProductEntity.product = product;
              purchaseProductEntity.quantity = purchaseProduct.quantity;
              purchaseProductEntity.price = new Decimal(purchaseProduct.price);

              return purchaseProductEntity;
            }),
          );

          return Promise.resolve(await this.purchaseRepository.save(entity));
        })
        .catch((error) => Promise.reject(error));
    });
  }
}

/**
 * Import and provide seeder classes for purchases.
 *
 * @module
 */
@Module({
  imports: [
    TypeOrmModule.forFeature([
      PurchaseEntity,
      PurchaseProductEntity,
      ProductTierEntity,
      ProductEntity,
      ProductCategoryEntity,
      VariantEntity,
      VariantCategoryEntity,
    ]),
  ],
  providers: [PurchaseSeederService],
  exports: [PurchaseSeederService],
})
export class PurchaseSeederModule {}
