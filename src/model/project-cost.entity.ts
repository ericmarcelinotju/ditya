import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import Decimal from 'decimal.js';
import { BaseEntity } from 'src/utils/entities';
import { currencyOptions } from './helper/currency.options';
import { ProjectEntity } from './project.entity';

@Entity({ name: 'project_cost' })
export class ProjectCostEntity extends BaseEntity {
  @Column()
  name: string;

  @Column({ length: 2048, nullable: true })
  description?: string;

  @Column()
  date: Date;

  @Column('decimal', currencyOptions)
  price: Decimal;

  @Column({ nullable: true })
  picture: string;

  @ManyToOne(() => ProjectEntity)
  @JoinColumn()
  project: ProjectEntity;
}
