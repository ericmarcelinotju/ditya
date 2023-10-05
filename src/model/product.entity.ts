import {
  Entity,
  Column,
  ManyToOne,
  JoinColumn,
  ManyToMany,
  JoinTable,
} from 'typeorm';
import Decimal from 'decimal.js';
import { BaseEntity } from 'src/utils/entities';
import { currencyOptions } from './helper/currency.options';
import { ProductCategoryEntity } from './product-category.entity';
import { VariantEntity } from './variant.entity';

@Entity({ name: 'product' })
export class ProductEntity extends BaseEntity {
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

  @ManyToOne(() => ProductCategoryEntity)
  @JoinColumn()
  category: ProductCategoryEntity;

  @ManyToMany(() => VariantEntity, { cascade: true })
  @JoinTable()
  variants: VariantEntity[];
}
