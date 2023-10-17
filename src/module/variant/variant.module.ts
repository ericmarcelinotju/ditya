import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { VariantController } from './variant.controller';
import { VariantService } from './variant.service';
import { VariantCategoryController } from './category/category.controller';
import { VariantEntity } from 'src/model/variant.entity';
import { VariantCategoryEntity } from 'src/model/variant-category.entity';
import { VariantCategoryService } from './category/category.service';

@Module({
  imports: [TypeOrmModule.forFeature([VariantEntity, VariantCategoryEntity])],
  controllers: [VariantController, VariantCategoryController],
  providers: [VariantService, VariantCategoryService],
  exports: [VariantService, VariantCategoryService],
})
export class VariantModule {}
