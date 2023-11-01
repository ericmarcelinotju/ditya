import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductEntity } from 'src/model/product.entity';
import { ProductCategoryEntity } from 'src/model/product-category.entity';
import { ProductController } from './product.controller';
import { ProductService } from './product.service';
import { VariantEntity } from 'src/model/variant.entity';
import { ProductCategoryController } from './category/category.controller';
import { ProductCategoryService } from './category/category.service';
import { ProductTierEntity } from 'src/model/product-tier.entity';
import { ProductTierController } from './tier/tier.controller';
import { ProductTierService } from './tier/tier.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      ProductEntity,
      ProductCategoryEntity,
      VariantEntity,
      ProductTierEntity,
    ]),
  ],
  controllers: [
    ProductController,
    ProductCategoryController,
    ProductTierController,
  ],
  providers: [ProductService, ProductCategoryService, ProductTierService],
  exports: [ProductService, ProductCategoryService, ProductTierService],
})
export class ProductModule {}
