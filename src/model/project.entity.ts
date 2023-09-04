import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from 'src/utils/entities';
import { UserEntity } from './user.entity';
import { ClientEntity } from './client.entity';

@Entity({ name: 'projects' })
export class ProjectEntity extends BaseEntity {
  @Column({ unique: true })
  id: string;

  @Column()
  code: string;

  @Column()
  name: string;

  @Column()
  status: string;

  @Column()
  source: string;

  @ManyToOne(() => ClientEntity)
  @JoinColumn()
  client: ClientEntity;

  @ManyToOne(() => UserEntity)
  @JoinColumn()
  user: UserEntity;
}
