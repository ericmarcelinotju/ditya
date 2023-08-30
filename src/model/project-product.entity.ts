import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from 'src/utils/entities';
import { ProjectUpdateEntity } from './project-update.entity';
import { ProductEntity } from './product.entity';

@Entity({ name: 'project_product' })
export class ProductProductEntity extends BaseEntity {
  @Column({ unique: true })
  id: string;

  @Column()
  quantity: number;

  @Column()
  price: number;

  @Column()
  status: string;
  
  @Column()
  source: string;

  @Column()
  user_id: string;

  @Column()
  client_id: string;

  @ManyToOne(() => ProjectUpdateEntity)
  @JoinColumn()
  project_update: ProjectUpdateEntity;

  @ManyToOne(() => ProductEntity)
  @JoinColumn()
  product: ProductEntity;
}
