import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from 'src/utils/entities';
import { VariantCategoryEntity } from './variant-category.entity';

@Entity({ name: 'variant' })
export class VariantEntity extends BaseEntity {
  @Column()
  name: string;

  @Column({ default: 'test' })
  code: string;

  @ManyToOne(() => VariantCategoryEntity)
  @JoinColumn()
  category: VariantCategoryEntity;
}
