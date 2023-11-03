import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ContractEntity } from 'src/model/contract.entity';
import { ContractController } from './contract.controller';
import { ContractService } from './contract.service';
import { MulterModule } from '@nestjs/platform-express';
import { ConfigService } from '@nestjs/config';
import { join } from 'path';

@Module({
  imports: [
    TypeOrmModule.forFeature([ContractEntity]),
    MulterModule.registerAsync({
      useFactory: async (configService: ConfigService) => ({
        dest: join(configService.get('MEDIA_PATH'), 'contract'),
      }),
      inject: [ConfigService],
    }),
  ],
  controllers: [ContractController],
  providers: [ContractService],
  exports: [ContractService],
})
export class ContractModule {}
