import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import Decimal from 'decimal.js';
import { BaseEntity } from 'src/utils/entities';
import { currencyOptions } from './helper/currency.options';
import { ProjectEntity } from './project.entity';
import { UserEntity } from './user.entity';

@Entity({ name: 'project_costs' })
export class ProjectCostEntity extends BaseEntity {
  @Column({ unique: true })
  id: string; 

  @Column()
  name: string;

  @Column()
  description: string;

  @Column()
  date: string;

  @Column('decimal', currencyOptions)
  price: Decimal;

  @Column()
  uom: string;

  @Column({ nullable: true })
  image: string;

  @ManyToOne(() => UserEntity)
  @JoinColumn()
  user: UserEntity;

  @ManyToOne(() => ProjectEntity)
  @JoinColumn()
  project: ProjectEntity;
}
