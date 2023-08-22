import { Entity, Column } from 'typeorm';
import { BaseEntity } from 'src/utils/entities';

@Entity({ name: 'tb_division' })
export class DivisionEntity extends BaseEntity {
  @Column({ unique: true })
  number: string;

  @Column()
  name: string;
}
