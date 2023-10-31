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

@Entity({ name: 'product' })
export class ProductEntity extends BaseEntity {
  @Column({ default: 'LOCAL' })
  source: string;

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

  @Column({
    nullable: true,
  })
  sku: string;

  @Column({
    nullable: true,
  })
  no: number;

  @Column({
    nullable: true,
  })
  unitCode: string;

  @Column({
    nullable: true,
  })
  contain: string;

  @Column({
    nullable: true,
  })
  unit: string;

  @Column({
    nullable: true,
  })
  hsCode: string;

  @Column({
    nullable: true,
  })
  tariffBM: number;

  @Column({
    nullable: true,
  })
  rateCOGS: number;

  @Column('decimal', { ...currencyOptions, nullable: true })
  insurance: Decimal;

  @Column('decimal', { ...currencyOptions, nullable: true })
  freight: Decimal;

  @Column('decimal', { ...currencyOptions, nullable: true })
  BMDuty: Decimal;

  @Column('decimal', { ...currencyOptions, nullable: true })
  ppn: Decimal;

  @Column('decimal', { ...currencyOptions, nullable: true })
  pph22: Decimal;

  @Column('decimal', { ...currencyOptions, nullable: true })
  repack: Decimal;

  @Column('decimal', { ...currencyOptions, nullable: true })
  others: Decimal;

  @Column('decimal', { ...currencyOptions, nullable: true })
  subtotal: Decimal;

  @Column('decimal', { ...currencyOptions, nullable: true })
  cogs: Decimal;

  @Column('decimal', { ...currencyOptions, nullable: true })
  sellPrice: Decimal;

  @Column('decimal', { ...currencyOptions, nullable: true })
  publishPrice: Decimal;

  @ManyToOne(() => ProductCategoryEntity)
  @JoinColumn()
  category: ProductCategoryEntity;

  @ManyToMany(() => VariantEntity, { cascade: true })
  @JoinTable()
  variants: VariantEntity[];

  @OneToMany(() => ProductTierEntity, (tier) => tier.product)
  tiers: ProductTierEntity[];
}
