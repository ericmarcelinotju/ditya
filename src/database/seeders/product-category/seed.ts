import { Injectable, Module } from '@nestjs/common';
import { InjectRepository, TypeOrmModule } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProductCategoryEntity } from 'src/model/product-category.entity';
import { productCategories } from './data';

/**
 * Service dealing with productCategory based operations.
 *
 * @class
 */
@Injectable()
export class ProductCategorySeederService {
  /**
   * Create an instance of class.
   *
   * @constructs
   *
   * @param {Repository<ProductCategoryEntity>} productCategoryRepository
   */
  constructor(
    @InjectRepository(ProductCategoryEntity)
    private readonly productCategoryRepository: Repository<ProductCategoryEntity>,
  ) {}
  /**
   * Seed all productCategorys.
   *
   * @function
   */
  create(): Array<Promise<ProductCategoryEntity>> {
    return productCategories.map(async (productCategory) => {
      return await this.productCategoryRepository
        .findOneBy({ code: productCategory.code })
        .then(async (dbProductCategory) => {
          // We check if a productCategory already exists.
          // If it does don't create a new one.
          if (dbProductCategory) {
            return Promise.resolve(null);
          }

          const entity = new ProductCategoryEntity();
          entity.code = productCategory.code;
          entity.name = productCategory.name;
          entity.description = productCategory.description;

          return Promise.resolve(
            await this.productCategoryRepository.save(entity),
          );
        })
        .catch((error) => Promise.reject(error));
    });
  }
}

/**
 * Import and provide seeder classes for productCategorys.
 *
 * @module
 */
@Module({
  imports: [TypeOrmModule.forFeature([ProductCategoryEntity])],
  providers: [ProductCategorySeederService],
  exports: [ProductCategorySeederService],
})
export class ProductCategorySeederModule {}
