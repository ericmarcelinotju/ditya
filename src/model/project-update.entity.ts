import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from 'src/utils/entities';
import { UserEntity } from './user.entity';

@Entity({ name: 'project_updates' })
export class ProjectUpdateEntity extends BaseEntity {
  @Column({ unique: true })
  id: string;

  @Column()
  number: number;

  @Column()
  name: string;

  @Column()
  status: string;
  
  @Column()
  source: string;

  @Column()
  user_id: string;

  @Column()
  client_id: string;

  @ManyToOne(() => UserEntity)
  @JoinColumn()
  user: UserEntity;
}
