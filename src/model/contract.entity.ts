import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from 'src/utils/entities';
import { ProjectEntity } from './project.entity';
import { ClientEntity } from './client.entity';

@Entity({ name: 'contracts' })
export class ContractEntity extends BaseEntity {
  @Column({ unique: true })
  id: string;

  @Column()
  code: string;

  @Column()
  date_from: string;

  @Column()
  date_to: string;

  @Column()
  content: string;

  @ManyToOne(() => ContractEntity, { nullable: true })
  @JoinColumn()
  contract: ContractEntity;

  @ManyToOne(() => ProjectEntity, { nullable: true })
  @JoinColumn()
  project: ProjectEntity;

  @ManyToOne(() => ClientEntity, { nullable: true })
  @JoinColumn()
  client: ClientEntity;
}
