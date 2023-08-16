import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import Decimal from 'decimal.js';
import { BaseEntity } from 'src/utils/entities';
import { currencyOptions } from './helper/currency.options';
import { ProductCategoryEntity } from './product-category.entity';

@Entity({ name: 'tb_product' })
export class ProductEntity extends BaseEntity {
  @Column({ unique: true })
  code: string;

  @Column()
  name: string;

  @Column()
  description: string;

  @Column('decimal', currencyOptions)
  purchasePrice: Decimal;

  @Column('decimal', currencyOptions)
  listPrice: Decimal;

  @Column()
  uom: string;

  @Column({ nullable: true })
  image: string;

  @ManyToOne(() => ProductCategoryEntity)
  @JoinColumn()
  category: ProductCategoryEntity;
}
