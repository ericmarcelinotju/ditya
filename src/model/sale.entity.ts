import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from 'src/utils/entities';
import { ProjectEntity } from './project.entity';
import { ClientEntity } from './client.entity';

@Entity({ name: 'sales' })
export class SaleEntity extends BaseEntity {
  @Column({ unique: true })
  id: string;
  
  @Column()
  code: string;
  
  @Column()
  name: string;

  @ManyToOne(() => ProjectEntity)
  @JoinColumn()
  project: ProjectEntity;

  @ManyToOne(() => ClientEntity)
  @JoinColumn()
  client: ClientEntity;
}
