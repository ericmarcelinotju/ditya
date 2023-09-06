import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import Decimal from 'decimal.js';
import { BaseEntity } from 'src/utils/entities';
import { currencyOptions } from './helper/currency.options';
import { ProjectEntity } from './project.entity';

@Entity()
export class ProjectCostEntity extends BaseEntity {
  @Column()
  name: string;

  @Column()
  description: string;

  @Column()
  date: string;

  @Column('decimal', currencyOptions)
  price: Decimal;

  @Column({ nullable: true })
  picture: string;

  @ManyToOne(() => ProjectEntity)
  @JoinColumn()
  project: ProjectEntity;
}
