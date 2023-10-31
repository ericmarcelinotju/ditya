import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from 'src/utils/entities';
import { QuotationEntity } from './quotation.entity';
import { ProductEntity } from './product.entity';
import { ProductTierEntity } from './product-tier.entity';

@Entity({ name: 'quotation_product' })
export class QuotationProductEntity extends BaseEntity {
  @Column()
  quantity: number;

  @ManyToOne(() => ProductTierEntity)
  @JoinColumn()
  tier: ProductTierEntity;

  @ManyToOne(() => ProductEntity)
  @JoinColumn()
  product: ProductEntity;

  @ManyToOne(() => QuotationEntity)
  @JoinColumn()
  quotation: QuotationEntity;
}
