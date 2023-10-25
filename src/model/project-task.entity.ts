import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from 'src/utils/entities';
import { ProjectEntity } from './project.entity';
import { ProjectTaskType } from 'src/constant/enum';

@Entity({ name: 'project_task' })
export class ProjectTaskEntity extends BaseEntity {
  @Column()
  name: string;

  @Column({ nullable: true })
  description: string;

  @Column({ nullable: true })
  date?: Date;

  @Column('text', { nullable: true, array: true })
  attendees: string[];

  @Column({ nullable: true })
  picture?: string;

  @Column({ nullable: true })
  attachment?: string;

  @Column('bool', { default: false })
  isFinish: boolean;

  @Column({ default: ProjectTaskType.MEETING })
  type: string;

  @ManyToOne(() => ProjectEntity)
  @JoinColumn()
  project: ProjectEntity;
}
