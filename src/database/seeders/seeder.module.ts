import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Seeder } from './seeder';
import { RoleSeederModule } from './role/seed';
import { UserSeederModule } from './user/seed';
import { PermissionSeederModule } from './permission/seed';
import { ProductSeederModule } from './product/seed';
import { ProductCategorySeederModule } from './product-category/seed';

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
    UserSeederModule,
    RoleSeederModule,
    PermissionSeederModule,
    ProductSeederModule,
    ProductCategorySeederModule,
  ],
  providers: [Seeder],
})
export class SeederModule {}
