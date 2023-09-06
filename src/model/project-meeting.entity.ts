import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from 'src/utils/entities';
import { ProjectUpdateEntity } from './project-update.entity';

@Entity()
export class ProjectMeetingEntity extends BaseEntity {
  @Column()
  date: Date;

  @Column()
  subject: string;

  @Column()
  attendees: string[];

  @Column()
  summary: string;

  @Column()
  pictures: string[];

  @Column()
  attachments: string[];

  @ManyToOne(() => ProjectUpdateEntity)
  @JoinColumn()
  project_update: ProjectUpdateEntity;
}
