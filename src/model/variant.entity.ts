import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from 'src/utils/entities';
import { VariantCategoryEntity } from './variant-category.entity';

@Entity({ name: 'variant' })
export class VariantEntity extends BaseEntity {
  @Column({ unique: true })
  code: string;

  @Column()
  name: string;

  @ManyToOne(() => VariantCategoryEntity)
  @JoinColumn()
  category: VariantCategoryEntity;
}
