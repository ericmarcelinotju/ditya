import { Entity, Column } from 'typeorm';
import { BaseEntity } from 'src/utils/entities';

@Entity({ name: 'product_categories' })
export class ProductCategoryEntity extends BaseEntity {
  @Column({ unique: true })
  code: string;

  @Column()
  name: string;

  @Column()
  description: string;
}
