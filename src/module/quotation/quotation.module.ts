import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { QuotationController } from './quotation.controller';
import { QuotationService } from './quotation.service';
import { QuotationEntity } from 'src/model/quotation.entity';
import { QuotationProductEntity } from 'src/model/quotation-product.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([QuotationEntity, QuotationProductEntity]),
  ],
  controllers: [QuotationController],
  providers: [QuotationService],
  exports: [QuotationService],
})
export class QuotationModule {}
