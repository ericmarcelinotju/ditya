import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { ProjectEntity } from './project.entity';
import { extend } from 'dayjs';
import { BaseEntity } from 'src/utils/entities';
import { ProductEntity } from './product.entity';

@Entity({ name: 'product_tier' })
export class ProductTierEntity extends BaseEntity {
  @Column()
  type: string;

  @Column()
  name: string;

  @Column()
  moq: number;

  @Column({ name: 'disc_rate' })
  discRate: number;

  @Column()
  price: number;

  @ManyToOne(() => ProductEntity)
  @JoinColumn()
  product: ProductEntity;
}
