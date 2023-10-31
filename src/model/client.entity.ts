import { Entity, Column, OneToMany } from 'typeorm';
import { BaseEntity } from 'src/utils/entities';
import { ClientAddressEntity } from './client-address.entity';
import { ClientContactEntity } from './client-contact.entity';
import { ContractEntity } from './contract.entity';

@Entity({ name: 'client' })
export class ClientEntity extends BaseEntity {
  @Column({ unique: true })
  code: string;

  @Column()
  name: string;

  @Column()
  company_type: string;

  @Column()
  purchase_type: string;

  @Column()
  credit: number;

  @Column({ nullable: true })
  phone_number: string;

  @Column({ nullable: true })
  email: string;

  @Column({ nullable: true })
  website: string;

  @OneToMany(() => ClientAddressEntity, (address) => address.client)
  addresses: ClientAddressEntity[];

  @OneToMany(() => ClientContactEntity, (contact) => contact.client)
  contacts: ClientContactEntity[];

  @OneToMany(() => ContractEntity, (contract) => contract.client)
  contracts: ContractEntity[];
}
