import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PurchaseController } from './purchase.controller';
import { PurchaseService } from './purchase.service';
import { PurchaseEntity } from 'src/model/purchase.entity';
import { PurchaseProductEntity } from 'src/model/purchase-product.entity';
import { ProductEntity } from 'src/model/product.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      PurchaseEntity,
      PurchaseProductEntity,
      ProductEntity,
    ]),
  ],
  controllers: [PurchaseController],
  providers: [PurchaseService],
  exports: [PurchaseService],
})
export class PurchaseModule {}
