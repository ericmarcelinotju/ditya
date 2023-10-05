import { Entity, Column } from 'typeorm';
import { BaseEntity } from 'src/utils/entities';

@Entity({ name: 'variant_category' })
export class VariantCategoryEntity extends BaseEntity {
  @Column()
  name: string;
}
