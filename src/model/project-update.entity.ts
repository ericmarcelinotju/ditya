import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from 'src/utils/entities';
import { UserEntity } from './user.entity';
import { ProjectEntity } from './project.entity';

@Entity({ name: 'project_updates' })
export class ProjectUpdateEntity extends BaseEntity {
  @Column({ unique: true })
  id: string;


  
  @Column()
  status: string;
  
  @Column()
  date: string;

  @Column()
  note: string;

  @ManyToOne(() => ProjectEntity)
  @JoinColumn()
  project: ProjectEntity;
}
