import { Entity, Column, OneToMany, JoinColumn } from 'typeorm';
import { BaseEntity } from 'src/utils/entities';
import { VariantEntity } from './variant.entity';

@Entity({ name: 'variant_category' })
export class VariantCategoryEntity extends BaseEntity {
  @Column()
  name: string;

  @OneToMany(() => VariantEntity, (variant) => variant.category)
  @JoinColumn()
  variants: VariantEntity[];
}
