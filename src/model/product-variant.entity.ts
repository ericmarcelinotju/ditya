import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from 'src/utils/entities';
import { ProductEntity } from './product.entity';
import { VariantEntity } from './variant.entity';

@Entity({ name: 'product_variants' })
export class ProductVariantEntity extends BaseEntity {
  @Column({ unique: true })
  id: string;


  @ManyToOne(() => ProductEntity)
  @JoinColumn()
  product: ProductEntity;
  
  @ManyToOne(() => ProductEntity)
  @JoinColumn()
  variant: VariantEntity;
  
}
