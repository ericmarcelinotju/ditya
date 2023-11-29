import { Column, Double, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { ProjectEntity } from './project.entity';
import { extend } from 'dayjs';
import { BaseEntity } from 'src/utils/entities';
import { ProductEntity } from './product.entity';
import { currencyOptions } from './helper/currency.options';
import Decimal from 'decimal.js';
import { DecimalTransformer } from './helper/decimal.transformer';

@Entity({ name: 'product_tier' })
export class ProductTierEntity extends BaseEntity {
  @Column()
  type: string;

  @Column()
  name: string;

  @Column()
  moq: number;

  @Column('decimal', {
    precision: 10,
    scale: 2,
    default: 0.0,
    transformer: new DecimalTransformer(),
    name: 'disc_rate',
  })
  discRate: Decimal;

  @Column('decimal', currencyOptions)
  price: Decimal;

  @ManyToOne(() => ProductEntity)
  @JoinColumn()
  product: ProductEntity;
}
