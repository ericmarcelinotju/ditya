import { Module } from '@nestjs/common';
import { UserModule } from './user/user.module';
import { RoleModule } from './role/role.module';
import { PermissionModule } from './permission/permission.module';
import { ProductModule } from './product/product.module';
import { ProductCategoryModule } from './product/category/category.module';
import { StatisticModule } from './statistic/statistic.module';
import { DivisionModule } from './division/division.module';

@Module({
  imports: [
    UserModule,
    RoleModule,
    DivisionModule,
    PermissionModule,

    ProductCategoryModule,
    ProductModule,

    StatisticModule,
  ],
})
export class IndexModule {}
