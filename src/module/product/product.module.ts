import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductEntity } from 'src/model/product.entity';
import { ProductCategoryEntity } from 'src/model/product-category.entity';
import { ProductController } from './product.controller';
import { ProductService } from './product.service';
import { VariantEntity } from 'src/model/variant.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      ProductEntity,
      ProductCategoryEntity,
      VariantEntity,
    ]),
  ],
  controllers: [ProductController],
  providers: [ProductService],
  exports: [ProductService],
})
export class ProductModule {}
