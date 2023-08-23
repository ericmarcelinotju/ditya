import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from 'src/utils/entities';
import { ContractEntity } from './contract.entity';
import { ProductEntity } from './product.entity';

@Entity({ name: 'contract_products' })
export class ContractProductEntity extends BaseEntity {
  @Column({ unique: true })
  id: string;

  @Column()
  price: number;


  @ManyToOne(() => ProductEntity)
  @JoinColumn()
  product: ProductEntity;

  @ManyToOne(() => ContractEntity)
  @JoinColumn()
  contract: ContractEntity;
}
