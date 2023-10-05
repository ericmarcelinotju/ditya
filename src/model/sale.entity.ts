import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from 'src/utils/entities';
import { ProjectEntity } from './project.entity';
import { ClientEntity } from './client.entity';
import { currencyOptions } from './helper/currency.options';
import Decimal from 'decimal.js';

@Entity({ name: 'sale' })
export class SaleEntity extends BaseEntity {
  @Column({ unique: true })
  code: string;

  @Column()
  note: string;

  @Column('decimal', currencyOptions)
  total_price: Decimal;

  @ManyToOne(() => ProjectEntity)
  @JoinColumn()
  project: ProjectEntity;

  @ManyToOne(() => ClientEntity)
  @JoinColumn()
  client: ClientEntity;
}
