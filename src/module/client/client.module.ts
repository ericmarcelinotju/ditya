import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ClientEntity } from 'src/model/client.entity';
import { DivisionController } from './client.controller';
import { ClientService } from './client.service';

@Module({
  imports: [TypeOrmModule.forFeature([ClientEntity])],
  controllers: [DivisionController],
  providers: [ClientService],
  exports: [ClientService],
})
export class DivisionModule {}
