import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from 'src/utils/entities';
import { ProjectUpdateEntity } from './project-update.entity';

@Entity({ name: 'project_meeting' })
export class ProjectMeetingEntity extends BaseEntity {
  @Column()
  date: Date;

  @Column()
  subject: string;

  @Column()
  attendee: string;

  @Column()
  summary: string;

  @Column()
  picture: string;

  @Column()
  attachment: string;

  @ManyToOne(() => ProjectUpdateEntity)
  @JoinColumn()
  projectUpdate: ProjectUpdateEntity;
}
