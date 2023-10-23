import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ContractEntity } from 'src/model/contract.entity';
import { ContractController } from './contract.controller';
import { ContractService } from './contract.service';
import { ContractProductController } from './product/product.controller';
import { ContractProductEntity } from 'src/model/contract-product.entity';
import { ContractProductService } from './product/product.service';

@Module({
  imports: [TypeOrmModule.forFeature([ContractEntity, ContractProductEntity])],
  controllers: [ContractController, ContractProductController],
  providers: [ContractService, ContractProductService],
  exports: [ContractService, ContractProductService],
})
export class ContractModule {}
