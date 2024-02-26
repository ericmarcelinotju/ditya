import { Module } from '@nestjs/common';
import { UserModule } from './user/user.module';
import { RoleModule } from './role/role.module';
import { PermissionModule } from './permission/permission.module';
import { ProductModule } from './product/product.module';
import { StatisticModule } from './statistic/statistic.module';
import { DivisionModule } from './division/division.module';
import { VariantModule } from './variant/variant.module';
import { ClientModule } from './client/client.module';
import { ProjectModule } from './project/project.module';
import { SaleModule } from './sale/sale.module';
import { QuotationModule } from './quotation/quotation.module';
import { DashboardModule } from './dashboard/dashboard.module';
import { ContractModule } from './contract/contract.module';
import { PurchaseModule } from './purchase/purchase.module';
import { NotificationModule } from './notification/notification.module';
import { SettingModule } from './setting/setting.module';

@Module({
  imports: [
    UserModule,
    RoleModule,
    PermissionModule,
    ClientModule,
    DivisionModule,
    ProductModule,
    VariantModule,
    ProjectModule,
    QuotationModule,
    StatisticModule,
    SaleModule,
    DashboardModule,
    ContractModule,
    PurchaseModule,
    NotificationModule,
    SettingModule,
  ],
})
export class IndexModule {}
