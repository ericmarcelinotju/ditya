import { Injectable, Module } from '@nestjs/common';
import { InjectRepository, TypeOrmModule } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { VariantCategoryEntity } from 'src/model/variant-category.entity';
import { variantCategories } from './data';

/**
 * Service dealing with variant based operations.
 *
 * @class
 */
@Injectable()
export class VariantCategorySeederService {
  /**
   * Create an instance of class.
   *
   * @constructs
   *
   * @param {Repository<VariantCategoryEntity>} variantRepository
   */
  constructor(
    @InjectRepository(VariantCategoryEntity)
    private readonly variantCategoryRepository: Repository<VariantCategoryEntity>,
  ) {}
  /**
   * Seed all variants.
   *
   * @function
   */
  create(): Array<Promise<VariantCategoryEntity>> {
    return variantCategories.map(async (variant) => {
      return await this.variantCategoryRepository
        .findOneBy({ name: variant.name })
        .then(async (dbVariant) => {
          // We check if a variant already exists.
          // If it does don't create a new one.
          if (dbVariant) {
            return Promise.resolve(null);
          }
          const entity = new VariantCategoryEntity();

          entity.name = variant.name;

          return Promise.resolve(
            await this.variantCategoryRepository.save(entity),
          );
        })
        .catch((error) => Promise.reject(error));
    });
  }
}

/**
 * Import and provide seeder classes for variants.
 *
 * @module
 */
@Module({
  imports: [TypeOrmModule.forFeature([VariantCategoryEntity])],
  providers: [VariantCategorySeederService],
  exports: [VariantCategorySeederService],
})
export class VariantcategorySeederModule {}
