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

@Module({
  imports: [
    TypeOrmModule.forFeature([
      ProductEntity,
      ProductCategoryEntity,
      VariantEntity,
      ProductTierEntity,
    ]),
  ],
  controllers: [ProductController, ProductCategoryController],
  providers: [ProductService, ProductCategoryService],
  exports: [ProductService, ProductCategoryService],
})
export class ProductModule {}
