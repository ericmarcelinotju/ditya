import { Entity, Column, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { ProjectStatus } from 'src/constant/enum';
import { BaseEntity } from 'src/utils/entities';
import { UserEntity } from './user.entity';
import { ClientEntity } from './client.entity';
import { ProjectCostEntity } from './project-cost.entity';
import { ProjectUpdateEntity } from './project-update.entity';
import { ProjectTaskEntity } from './project-task.entity';
import { QuotationEntity } from './quotation.entity';
import { currencyOptions } from './helper/currency.options';
import Decimal from 'decimal.js';

@Entity({ name: 'project' })
export class ProjectEntity extends BaseEntity {
  @Column()
  code: string;

  @Column()
  name: string;

  @Column({ length: 2048, nullable: true })
  description?: string;

  @Column()
  status: ProjectStatus;

  @Column()
  source: string;

  @Column({ nullable: true })
  date?: Date;

  @Column({ nullable: true })
  reason?: string;

  @Column({ nullable: true })
  expiredAt?: Date;

  @Column('decimal', currencyOptions)
  estimate: Decimal;

  @Column({ default: 0 })
  priority: number;

  @ManyToOne(() => ClientEntity)
  @JoinColumn()
  client: ClientEntity;

  @ManyToOne(() => UserEntity)
  @JoinColumn()
  user: UserEntity;

  @OneToMany(() => ProjectCostEntity, (cost) => cost.project)
  costs: ProjectCostEntity[];

  @OneToMany(() => ProjectUpdateEntity, (update) => update.project)
  updates: ProjectUpdateEntity[];

  @OneToMany(() => ProjectTaskEntity, (task) => task.project)
  tasks: ProjectTaskEntity[];

  @OneToMany(() => QuotationEntity, (quotation) => quotation.project)
  quotations: QuotationEntity[];
}
