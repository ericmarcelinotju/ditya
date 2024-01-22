import {
  Entity,
  Column,
  ManyToOne,
  JoinColumn,
  ManyToMany,
  JoinTable,
  OneToMany,
} from 'typeorm';
import Decimal from 'decimal.js';
import { BaseEntity } from 'src/utils/entities';
import { currencyOptions } from './helper/currency.options';
import { ProductCategoryEntity } from './product-category.entity';
import { VariantEntity } from './variant.entity';
import { ProductTierEntity } from './product-tier.entity';
import { DecimalTransformer } from './helper/decimal.transformer';
import { ProductSource } from 'src/constant/enum';

@Entity({ name: 'product' })
export class ProductEntity extends BaseEntity {
  @Column({ default: ProductSource.LOCAL })
  source: ProductSource;

  @Column({ unique: true })
  code: string;

  @Column()
  name: string;

  @Column({ length: 2048, nullable: true })
  description: string;

  @Column()
  stock: number;

  @Column('decimal', currencyOptions)
  cost: Decimal;

  @Column('decimal', currencyOptions)
  price: Decimal;

  @Column({ nullable: true })
  sku?: string;

  @Column({ nullable: true })
  no?: string;

  @Column({
    name: 'unit_code',
    nullable: true,
  })
  unitCode?: string;

  @Column({ nullable: true })
  contain?: string;

  @Column({ nullable: true })
  unit?: string;

  @Column({
    name: 'hs_code',
    nullable: true,
  })
  hsCode?: string;

  @Column('decimal', {
    precision: 10,
    scale: 2,
    transformer: new DecimalTransformer(),
    name: 'tariff_bm',
    nullable: true,
  })
  bmTariff?: Decimal;

  @Column('decimal', {
    precision: 10,
    scale: 2,
    transformer: new DecimalTransformer(),
    name: 'rate_cogs',
    nullable: true,
  })
  rateCOGS?: Decimal;

  @Column('decimal', { ...currencyOptions, nullable: true })
  insurance?: Decimal;

  @Column('decimal', { ...currencyOptions, nullable: true })
  freight?: Decimal;

  @Column('decimal', { ...currencyOptions, name: 'bm_duty', nullable: true })
  bmDuty: Decimal;

  @Column('decimal', { ...currencyOptions, nullable: true })
  ppn?: Decimal;

  @Column('decimal', { ...currencyOptions, nullable: true })
  pph22?: Decimal;

  @Column('decimal', { ...currencyOptions, nullable: true })
  repack?: Decimal;

  @Column('decimal', { ...currencyOptions, nullable: true })
  others?: Decimal;

  @Column('decimal', { ...currencyOptions, name: 'sub_total', nullable: true })
  subTotal?: Decimal;

  @Column('decimal', { ...currencyOptions, nullable: true })
  cogs?: Decimal;

  @Column('decimal', { ...currencyOptions, name: 'sell_price', nullable: true })
  sellPrice?: Decimal;

  @Column('decimal', {
    ...currencyOptions,
    name: 'publish_price',
    nullable: true,
  })
  publishPrice?: Decimal;

  @Column({ nullable: true })
  entryDate: Date;

  @Column({ nullable: true })
  expDate: Date;

  @Column({ nullable: true })
  batchNumber: string;

  @ManyToOne(() => ProductCategoryEntity)
  @JoinColumn()
  category: ProductCategoryEntity;

  @ManyToMany(() => VariantEntity, { cascade: true })
  @JoinTable()
  variants: VariantEntity[];

  @OneToMany(() => ProductTierEntity, (tier) => tier.product)
  tiers: ProductTierEntity[];
}
