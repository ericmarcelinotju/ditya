import { Entity, Column, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from 'src/utils/entities';
import { ClientEntity } from './client.entity';

@Entity({ name: 'client_contact' })
export class ClientContactEntity extends BaseEntity {
  @Column()
  name: string;

  @Column()
  division: string;

  @Column({ name: 'phone_number' })
  phoneNumber: string;

  @Column()
  email: string;

  @ManyToOne(() => ClientEntity)
  client: ClientEntity;
}
