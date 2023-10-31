import { Entity, Column, OneToMany } from 'typeorm';
import { BaseEntity } from 'src/utils/entities';
import { PurchaseProductEntity } from './purchase-product.entity';

@Entity({ name: 'purchase' })
export class PurchaseEntity extends BaseEntity {
  @Column({ unique: true })
  code: string;

  @Column({ length: 2048, nullable: true })
  note?: string;

  @Column()
  vendor: string;

  @Column()
  date: Date;

  @OneToMany(
    () => PurchaseProductEntity,
    (purchaseProduct) => purchaseProduct.purchase,
  )
  purchaseProducts: PurchaseProductEntity[];
}
