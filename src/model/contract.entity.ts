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
  dateFrom: Date;

  @Column()
  dateTo: Date;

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
