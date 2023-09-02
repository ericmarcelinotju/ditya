import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { VariantCategoryEntity } from 'src/model/variant-category.entity';
import { VariantCategoryController } from './category.controller';
import { VariantCategoryService } from './category.service';

@Module({
  imports: [TypeOrmModule.forFeature([VariantCategoryEntity])],
  controllers: [VariantCategoryController],
  providers: [VariantCategoryService],
  exports: [VariantCategoryService],
})
export class VariantCategoryModule {}
