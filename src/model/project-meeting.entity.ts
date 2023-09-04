import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from 'src/utils/entities';
import { ProjectUpdateEntity } from './project-update.entity';
import { ProductEntity } from './product.entity';
import Decimal from 'decimal.js';

@Entity({ name: 'project_updates' })
export class ProjectMeetingEntity extends BaseEntity {
  @Column({ unique: true })
  id: string;

  @Column()
  qty: number;

  @Column()
  price: Decimal;

  @ManyToOne(() => ProductEntity)
  @JoinColumn()
  product: ProductEntity;

  @ManyToOne(() => ProjectUpdateEntity)
  @JoinColumn()
  project_update: ProjectUpdateEntity;
}
