import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SaleEntity } from 'src/model/sale.entity';
import { SaleController } from './sale.controller';
import { SaleService } from './sale.service';
import { ProjectEntity } from 'src/model/project.entity';
import { ClientEntity } from 'src/model/client.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([SaleEntity, ProjectEntity, ClientEntity]),
  ],
  controllers: [SaleController],
  providers: [SaleService],
  exports: [SaleService],
})
export class SaleModule {}
