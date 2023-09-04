import { Entity, Column } from 'typeorm';
import { BaseEntity } from 'src/utils/entities';

@Entity({ name: 'divisions' })
export class DivisionEntity extends BaseEntity {
  @Column({ unique: true })
  code: string;

  @Column()
  name: string;
}
