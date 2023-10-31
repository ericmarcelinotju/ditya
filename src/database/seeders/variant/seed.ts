import { Injectable, Module } from '@nestjs/common';
import { InjectRepository, TypeOrmModule } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { VariantEntity } from 'src/model/variant.entity';
import { VariantCategoryEntity } from 'src/model/variant-category.entity';
import { variants } from './data';

/**
 * Service dealing with variant based operations.
 *
 * @class
 */
@Injectable()
export class VariantSeederService {
  /**
   * Create an instance of class.
   *
   * @constructs
   *
   * @param {Repository<VariantEntity>} variantRepository
   * @param {Repository<VariantCategoryEntity>} variantCategoryRepository
   */
  constructor(
    @InjectRepository(VariantEntity)
    private readonly variantRepository: Repository<VariantEntity>,
    @InjectRepository(VariantCategoryEntity)
    private readonly variantCategoryRepository: Repository<VariantCategoryEntity>,
  ) {}
  /**
   * Seed all variants.
   *
   * @function
   */
  create(): Array<Promise<VariantEntity>> {
    return variants.map(async (variant) => {
      return await this.variantRepository
        .findOneBy({ name: variant.name })
        .then(async (dbVariant) => {
          // We check if a variant already exists.
          // If it does don't create a new one.
          if (dbVariant) {
            return Promise.resolve(null);
          }
          const entity = new VariantEntity();

          const category = await this.variantCategoryRepository.findOneBy({
            name: variant.category,
          });

          entity.code = variant.code;
          entity.name = variant.name;
          entity.category = category;

          return Promise.resolve(await this.variantRepository.save(entity));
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
  imports: [TypeOrmModule.forFeature([VariantEntity, VariantCategoryEntity])],
  providers: [VariantSeederService],
  exports: [VariantSeederService],
})
export class VariantSeederModule {}
