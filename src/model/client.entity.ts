import { Entity, Column } from 'typeorm';
import { BaseEntity } from 'src/utils/entities';

@Entity({ name: 'clients' })
export class ClientEntity extends BaseEntity {
  @Column({ unique: true })
  id: string;

  @Column()
  name: string;

  @Column()
  company_type: string;

  @Column()
  purchase_type: string;

  @Column()
  business_unit: string;

  @Column()
  credit: number;

  @Column({ nullable: true })
  ticket_no: string;

  @Column({ nullable: true })
  field_coordinate: string;

}
