import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from 'src/utils/entities';
import { ContractEntity } from './contract.entity';
import { ProductEntity } from './product.entity';
import Decimal from 'decimal.js';

@Entity({ name: 'contract_product' })
export class ContractProductEntity extends BaseEntity {
  @Column({ unique: true })
  id: string;

  @Column()
  price: Decimal;

  @ManyToOne(() => ProductEntity)
  @JoinColumn()
  product: ProductEntity;

  @ManyToOne(() => ContractEntity)
  @JoinColumn()
  contract: ContractEntity;
}
