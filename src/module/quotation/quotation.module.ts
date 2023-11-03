import { extname, join } from 'path';
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MulterModule } from '@nestjs/platform-express';
import { ConfigService } from '@nestjs/config';
import { QuotationController } from './quotation.controller';
import { QuotationService } from './quotation.service';
import { QuotationEntity } from 'src/model/quotation.entity';
import { QuotationProductEntity } from 'src/model/quotation-product.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([QuotationEntity, QuotationProductEntity]),
    MulterModule.registerAsync({
      useFactory: async (configService: ConfigService) => ({
        dest: join(configService.get('MEDIA_PATH'), 'quotation'),
      }),
      inject: [ConfigService],
    }),
  ],
  controllers: [QuotationController],
  providers: [QuotationService],
  exports: [QuotationService],
})
export class QuotationModule {}
