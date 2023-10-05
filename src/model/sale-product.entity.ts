import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import Decimal from 'decimal.js';
import { BaseEntity } from 'src/utils/entities';
import { ProductEntity } from './product.entity';
import { SaleEntity } from './sale.entity';
import { currencyOptions } from './helper/currency.options';

@Entity({ name: 'sale_product' })
export class SaleProductEntity extends BaseEntity {
  @Column()
  quantity: number;

  @Column('decimal', currencyOptions)
  price: Decimal;

  @ManyToOne(() => SaleEntity)
  @JoinColumn()
  sale: SaleEntity;

  @ManyToOne(() => ProductEntity)
  @JoinColumn()
  product: ProductEntity;
}
