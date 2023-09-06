import { Entity, Column, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from 'src/utils/entities';
import { ClientEntity } from './client.entity';

@Entity()
export class ClientAddressEntity extends BaseEntity {
  @Column()
  address: string;

  @Column()
  province: string;

  @Column()
  city: string;

  @Column()
  district: string;

  @Column()
  subDistrict: string;

  @Column()
  postalCode: string;

  @Column('int', { array: true, nullable: true })
  coordinates: number[];

  @ManyToOne(() => ClientEntity)
  @JoinColumn()
  client: ClientEntity;
}
