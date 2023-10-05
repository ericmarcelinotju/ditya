import { Module } from '@nestjs/common';
import { UserModule } from './user/user.module';
import { RoleModule } from './role/role.module';
import { PermissionModule } from './permission/permission.module';
import { ProductModule } from './product/product.module';
import { StatisticModule } from './statistic/statistic.module';
import { DivisionModule } from './division/division.module';
import { VariantCategoryModule } from './variant/category/category.module';
import { VariantModule } from './variant/variant.module';
import { ClientModule } from './client/client.module';
import { ProjectModule } from './project/project.module';
import { SaleModule } from './sale/sale.module';

@Module({
  imports: [
    UserModule,
    RoleModule,
    DivisionModule,
    PermissionModule,
    ClientModule,
    VariantCategoryModule,
    VariantModule,
    ProductModule,
    ProjectModule,
    StatisticModule,
    SaleModule,
  ],
})
export class IndexModule {}
