import { Entity, Column } from 'typeorm';
import { BaseEntity } from 'src/utils/entities';

@Entity({ name: 'product_category' })
export class ProductCategoryEntity extends BaseEntity {
  @Column({ unique: true })
  code: string;

  @Column()
  name: string;

  @Column({ length: 2048, nullable: true })
  description: string;
}
