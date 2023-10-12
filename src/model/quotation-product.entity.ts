import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import Decimal from 'decimal.js';
import { BaseEntity } from 'src/utils/entities';
import { ContractEntity } from './contract.entity';
import { ProductEntity } from './product.entity';
import { currencyOptions } from './helper/currency.options';

@Entity({ name: 'quotation_product' })
export class ContractProductEntity extends BaseEntity {
  @Column()
  quantity: number;

  @Column('decimal', currencyOptions)
  price: Decimal;

  @ManyToOne(() => ProductEntity)
  @JoinColumn()
  product: ProductEntity;

  @ManyToOne(() => ContractEntity)
  @JoinColumn()
  contract: ContractEntity;
}
