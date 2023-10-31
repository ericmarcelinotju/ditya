import { Entity, Column, ManyToOne, JoinColumn, OneToOne } from 'typeorm';
import { BaseEntity } from 'src/utils/entities';
import { ProductEntity } from './product.entity';
import { PurchaseEntity } from './purchase.entity';
import { currencyOptions } from './helper/currency.options';
import Decimal from 'decimal.js';

@Entity({ name: 'purchase_product' })
export class PurchaseProductEntity extends BaseEntity {
  @Column('decimal', currencyOptions)
  price: Decimal;

  @Column()
  quantity: number;

  @ManyToOne(() => ProductEntity)
  @JoinColumn()
  product: ProductEntity;

  @ManyToOne(() => PurchaseEntity)
  @JoinColumn()
  purchase: PurchaseEntity;
}
