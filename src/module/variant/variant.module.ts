import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { VariantController } from './variant.controller';
import { VariantService } from './variant.service';
import { VariantEntity } from 'src/model/variant.entity';
import { VariantCategoryEntity } from 'src/model/variant-category.entity';

@Module({
  imports: [TypeOrmModule.forFeature([VariantEntity, VariantCategoryEntity])],
  controllers: [VariantController],
  providers: [VariantService],
  exports: [VariantService],
})
export class VariantModule {}
