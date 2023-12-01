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

  @Column({ name: 'company_type' })
  companyType: string;

  @Column({ name: 'purchase_type' })
  purchaseType: string;

  @Column()
  credit: number;

  @Column({ nullable: true, name: 'phone_number' })
  phoneNumber?: string;

  @Column({ nullable: true })
  email?: string;

  @Column({ nullable: true })
  website?: string;

  @OneToMany(() => ClientAddressEntity, (address) => address.client, {
    cascade: true,
  })
  addresses: ClientAddressEntity[];

  @OneToMany(() => ClientContactEntity, (contact) => contact.client, {
    cascade: true,
  })
  contacts: ClientContactEntity[];

  @OneToMany(() => ContractEntity, (contract) => contract.client)
  contracts: ContractEntity[];
}
