import { Injectable, Module } from '@nestjs/common';
import { InjectRepository, TypeOrmModule } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import Decimal from 'decimal.js';
import { ProductEntity } from 'src/model/product.entity';
import { products } from './data';
import { ProductCategoryEntity } from 'src/model/product-category.entity';

/**
 * Service dealing with product based operations.
 *
 * @class
 */
@Injectable()
export class ProductSeederService {
  /**
   * Create an instance of class.
   *
   * @constructs
   *
   * @param {Repository<ProductEntity>} productRepository
   * @param {Repository<ProductCategoryEntity>} productCategoryRepository
   * @param {Repository<TaxEntity>} taxRepository
   */
  constructor(
    @InjectRepository(ProductEntity)
    private readonly productRepository: Repository<ProductEntity>,
    @InjectRepository(ProductCategoryEntity)
    private readonly productCategoryRepository: Repository<ProductCategoryEntity>,
  ) {}
  /**
   * Seed all products.
   *
   * @function
   */
  create(): Array<Promise<ProductEntity>> {
    return products.map(async (product) => {
      return await this.productRepository
        .findOneBy({ code: product.code })
        .then(async (dbProduct) => {
          // We check if a product already exists.
          // If it does don't create a new one.
          if (dbProduct) {
            return Promise.resolve(null);
          }

          const entity = new ProductEntity();
          entity.code = product.code;
          entity.name = product.name;
          entity.description = product.description;
          entity.purchasePrice = new Decimal(product.purchasePrice);
          entity.listPrice = new Decimal(product.listPrice);
          entity.uom = product.uom;

          const category = await this.productCategoryRepository.findOneByOrFail(
            {
              code: product.categoryCode,
            },
          );
          entity.category = category;

          return Promise.resolve(await this.productRepository.save(entity));
        })
        .catch((error) => Promise.reject(error));
    });
  }
}

/**
 * Import and provide seeder classes for products.
 *
 * @module
 */
@Module({
  imports: [
    TypeOrmModule.forFeature([
      ProductEntity,
      ProductCategoryEntity,
    ]),
  ],
  providers: [ProductSeederService],
  exports: [ProductSeederService],
})
export class ProductSeederModule {}
