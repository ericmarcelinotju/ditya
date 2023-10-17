import { Entity, Column, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import Decimal from 'decimal.js';
import { BaseEntity } from 'src/utils/entities';
import { currencyOptions } from './helper/currency.options';
import { ProjectEntity } from './project.entity';
import { QuotationProductEntity } from './quotation-product.entity';

@Entity({ name: 'quotation' })
export class QuotationEntity extends BaseEntity {
  @Column({ unique: true })
  code: string;

  @Column()
  date: Date;

  @Column('decimal', currencyOptions)
  totalPrice: Decimal;

  @ManyToOne(() => ProjectEntity)
  @JoinColumn()
  project: ProjectEntity;

  @OneToMany(
    () => QuotationProductEntity,
    (quotationProduct) => quotationProduct.quotation,
    { cascade: true },
  )
  quotationProducts: QuotationProductEntity[];
}
