import { Entity, Column, ManyToOne } from 'typeorm';
import { BaseEntity } from 'src/utils/entities';
import { ClientEntity } from './client.entity';

@Entity({ name: 'client_address' })
export class ClientAddressEntity extends BaseEntity {
  @Column()
  name: string;

  @Column()
  address: string;

  @Column()
  province: string;

  @Column()
  city: string;

  @Column()
  district: string;

  @Column({ name: 'sub_district' })
  subDistrict: string;

  @Column({ name: 'postal_code' })
  postalCode: string;

  @Column('int', { array: true, nullable: true })
  coordinates?: number[];

  @Column({ name: 'is_default', nullable: true, default: false })
  isDefault: boolean;

  @ManyToOne(() => ClientEntity)
  client: ClientEntity;
}
