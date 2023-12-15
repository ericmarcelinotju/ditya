import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from 'src/utils/entities';
import { QuotationEntity } from './quotation.entity';
import { ProductEntity } from './product.entity';
import { ProductTierEntity } from './product-tier.entity';
import { currencyOptions } from './helper/currency.options';
import Decimal from 'decimal.js';

@Entity({ name: 'quotation_product' })
export class QuotationProductEntity extends BaseEntity {
  @Column()
  quantity: number;

  @Column('decimal', currencyOptions)
  price: Decimal;

  @ManyToOne(() => ProductTierEntity)
  @JoinColumn()
  tier: ProductTierEntity;

  @ManyToOne(() => ProductEntity)
  @JoinColumn()
  product: ProductEntity;

  @ManyToOne(() => QuotationEntity)
  @JoinColumn()
  quotation: QuotationEntity;
}
