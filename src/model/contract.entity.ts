import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import Decimal from 'decimal.js';
import { BaseEntity } from 'src/utils/entities';
import { currencyOptions } from './helper/currency.options';
import { ProductCategoryEntity } from './product-category.entity';

@Entity({ name: 'contracts' })
export class ContractEntity extends BaseEntity {
  @Column({ unique: true })
  id: string;

  @Column()
  number: number;

  @Column()
  date_from: Date;

  @Column()
  date_to: Date;

  @Column()
  content: string;

  @Column({ nullable: true })
  image: string;

  @Column({ nullable: true })
  parent_id: string;

}
