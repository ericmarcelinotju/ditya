import { Entity, Column, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import Decimal from 'decimal.js';
import { BaseEntity } from 'src/utils/entities';
import { currencyOptions } from './helper/currency.options';
import { ProjectEntity } from './project.entity';
import { QuotationProductEntity } from './quotation-product.entity';
import { UserEntity } from './user.entity';

@Entity({ name: 'quotation' })
export class QuotationEntity extends BaseEntity {
  @Column({ unique: true })
  code: string;

  @Column()
  startDate: Date;

  @Column()
  endDate: Date;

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

  @Column('bool', { default: false })
  approveManager: boolean;

  @ManyToOne(() => UserEntity, { nullable: true })
  @JoinColumn()
  approvedBy?: UserEntity;

  @Column('bool', { default: false })
  approveClient: boolean;

  @Column({ nullable: true })
  approvalAttachment?: string;
}
