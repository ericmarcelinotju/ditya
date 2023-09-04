import { Entity, Column } from 'typeorm';
import { BaseEntity } from 'src/utils/entities';

@Entity({ name: 'variant_categories' })
export class VariantCategoryEntity extends BaseEntity {
  @Column({ unique: true })
  id: string;

  @Column()
  name: string;

}
