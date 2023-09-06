import { Entity, Column } from 'typeorm';
import { BaseEntity } from 'src/utils/entities';

@Entity()
export class DivisionEntity extends BaseEntity {
  @Column({ unique: true })
  code: string;

  @Column()
  name: string;
}
