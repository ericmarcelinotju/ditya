import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import Decimal from 'decimal.js';
import { BaseEntity } from 'src/utils/entities';
import { ProjectUpdateEntity } from './project-update.entity';
import { currencyOptions } from './helper/currency.options';

@Entity({ name: 'quotation' })
export class QuotationEntity extends BaseEntity {
  @Column({ unique: true })
  code: string;

  @Column()
  date: Date;

  @Column('decimal', currencyOptions)
  total_price: Decimal;

  @ManyToOne(() => ProjectUpdateEntity)
  @JoinColumn()
  project_update: ProjectUpdateEntity;
}
