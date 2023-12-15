import { Injectable, Module } from '@nestjs/common';
import { InjectRepository, TypeOrmModule } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { QuotationEntity } from 'src/model/quotation.entity';
import * as dateUtils from 'src/utils/date';
import { quotations } from './data';
import { QuotationProductEntity } from 'src/model/quotation-product.entity';
import { ProductEntity } from 'src/model/product.entity';
import { ProductTierEntity } from 'src/model/product-tier.entity';
import { ProductCategoryEntity } from 'src/model/product-category.entity';
import { VariantEntity } from 'src/model/variant.entity';
import { VariantCategoryEntity } from 'src/model/variant-category.entity';
import { ProjectEntity } from 'src/model/project.entity';
import { ProjectCostEntity } from 'src/model/project-cost.entity';
import { ProjectUpdateEntity } from 'src/model/project-update.entity';
import { UserEntity } from 'src/model/user.entity';
import { ClientEntity } from 'src/model/client.entity';
import { ContractEntity } from 'src/model/contract.entity';
import { ProjectTaskEntity } from 'src/model/project-task.entity';
import Decimal from 'decimal.js';

/**
 * Service dealing with quotation based operations.
 *
 * @class
 */
@Injectable()
export class QuotationSeederService {
  /**
   * Create an instance of class.
   *
   * @constructs
   *
   * @param {Repository<QuotationEntity>} quotationRepository
   * @param {Repository<ProjectEntity>} projectRepository
   * @param {Repository<ProductEntity>} productRepository
   * @param {Repository<ProductTierEntity>} productTierRepository
   *
   */
  constructor(
    @InjectRepository(QuotationEntity)
    private readonly quotationRepository: Repository<QuotationEntity>,
    @InjectRepository(ProjectEntity)
    private readonly projectRepository: Repository<ProjectEntity>,
    @InjectRepository(ProductEntity)
    private readonly productRepository: Repository<ProductEntity>,
    @InjectRepository(ProductTierEntity)
    private readonly productTierRepository: Repository<ProductTierEntity>,
  ) {}
  /**
   * Seed all quotations.
   *
   * @function
   */
  create(): Array<Promise<QuotationEntity>> {
    return quotations.map(async (quotation) => {
      return await this.quotationRepository
        .findOneBy({ code: quotation.code })
        .then(async (dbQuotation) => {
          // We check if a quotation already exists.
          // If it does don't create a new one.
          if (dbQuotation) {
            return Promise.resolve(null);
          }

          const entity = new QuotationEntity();

          entity.code = quotation.code;
          entity.dateFrom = dateUtils.toDate(
            quotation.dateFrom,
            'DD MMMM YYYY',
          );
          entity.dateTo = dateUtils.toDate(quotation.dateTo, 'DD MMMM YYYY');

          const project = await this.projectRepository.findOneBy({
            code: quotation.projectCode,
          });
          entity.project = project;

          entity.quotationProducts = await Promise.all(
            quotation.quotationProducts.map(async (quotationProduct) => {
              const quotationProductEntity = new QuotationProductEntity();

              const product = await this.productRepository.findOneBy({
                code: quotationProduct.productCode,
              });
              const productTier = await this.productTierRepository.findOneBy({
                product: {
                  id: product.id,
                },
                type: quotationProduct.tierType,
                name: quotationProduct.tierName,
              });
              quotationProductEntity.product = product;
              quotationProductEntity.tier = productTier;
              quotationProductEntity.price = new Decimal(
                quotationProduct.price,
              );
              quotationProductEntity.quantity = quotationProduct.quantity;

              return quotationProductEntity;
            }),
          );

          return Promise.resolve(await this.quotationRepository.save(entity));
        })
        .catch((error) => Promise.reject(error));
    });
  }
}

/**
 * Import and provide seeder classes for quotations.
 *
 * @module
 */
@Module({
  imports: [
    TypeOrmModule.forFeature([
      ProjectEntity,
      ProjectCostEntity,
      ProjectUpdateEntity,
      UserEntity,
      ClientEntity,
      ContractEntity,
      ProjectTaskEntity,
      QuotationEntity,
      QuotationProductEntity,
      ProductTierEntity,
      ProductEntity,
      ProductCategoryEntity,
      VariantEntity,
      VariantCategoryEntity,
    ]),
  ],
  providers: [QuotationSeederService],
  exports: [QuotationSeederService],
})
export class QuotationSeederModule {}
