import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from 'src/utils/entities';
import { ProjectEntity } from './project.entity';
import { ProjectStatus } from 'src/constant/enum';
import { UserEntity } from './user.entity';

@Entity({ name: 'project_update' })
export class ProjectUpdateEntity extends BaseEntity {
  @Column()
  status: ProjectStatus;

  @Column()
  date: Date;

  @Column({ nullable: true })
  note?: string;

  @ManyToOne(() => ProjectEntity)
  @JoinColumn()
  project: ProjectEntity;

  @ManyToOne(() => UserEntity)
  @JoinColumn()
  user: UserEntity;
}
