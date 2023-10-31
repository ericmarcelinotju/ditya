import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Seeder } from './seeder';
import { RoleSeederModule } from './role/seed';
import { UserSeederModule } from './user/seed';
import { PermissionSeederModule } from './permission/seed';
import { DivisionSeederModule } from './division/seed';
import { ClientSeederModule } from './client/seed';
import { ProjectSeederModule } from './project/seed';
import { QuotationSeederModule } from './quotation/seed';
import { PurchaseSeederModule } from './purchase/seed';
import { ContractModule } from 'src/module/contract/contract.module';
import { VariantSeederModule } from './variant/seed';
import { VariantcategorySeederModule } from './variant/category/seed';

/**
 * Import and provide seeder classes.
 *
 * @module
 */
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      useFactory: async (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get('DATABASE_HOST'),
        port: configService.get('DATABASE_PORT'),
        username: configService.get('DATABASE_USER'),
        password: configService.get('DATABASE_PASSWORD'),
        database: configService.get('DATABASE_NAME'),
        synchronize: true,
        autoLoadEntities: true,
      }),
      inject: [ConfigService],
    }),
    ClientSeederModule,
    DivisionSeederModule,
    PermissionSeederModule,
    RoleSeederModule,
    VariantSeederModule,
    VariantcategorySeederModule,
    UserSeederModule,
    ProjectSeederModule,
    QuotationSeederModule,
    PurchaseSeederModule,
    ContractModule,
  ],
  providers: [Seeder],
})
export class SeederModule {}
