import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from 'src/utils/entities';
import { ProjectEntity } from './project.entity';
import { ClientEntity } from './client.entity';
import Decimal from 'decimal.js';
import { currencyOptions } from './helper/currency.options';

@Entity({ name: 'contract' })
export class ContractEntity extends BaseEntity {
  @Column({ unique: true })
  code: string;

  @Column()
  date_from: Date;

  @Column()
  date_to: Date;

  @Column('decimal', currencyOptions)
  total_price: Decimal;

  @Column()
  content: string;

  @ManyToOne(() => ContractEntity, { nullable: true })
  @JoinColumn()
  contract: ContractEntity;

  @ManyToOne(() => ProjectEntity, { nullable: true })
  @JoinColumn()
  project: ProjectEntity;

  @ManyToOne(() => ClientEntity)
  @JoinColumn()
  client: ClientEntity;
}
