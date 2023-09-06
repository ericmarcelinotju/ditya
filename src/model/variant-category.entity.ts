import { Entity, Column } from 'typeorm';
import { BaseEntity } from 'src/utils/entities';

@Entity()
export class VariantCategoryEntity extends BaseEntity {
  

  @Column()
  name: string;
}
