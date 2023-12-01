import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from 'src/utils/entities';
import { RoleEntity } from './role.entity';
import { DivisionEntity } from './division.entity';

@Entity({ name: 'user' })
export class UserEntity extends BaseEntity {
  @Column({ unique: true })
  username: string;

  @Column({ unique: true })
  phone: string;

  @Column({ unique: true })
  email: string;

  @Column({ name: 'first_name', nullable: true })
  firstName?: string;

  @Column({ name: 'last_name', nullable: true })
  lastName?: string;

  @Column()
  password: string;

  @Column({ nullable: true })
  avatar?: string;

  @ManyToOne(() => RoleEntity, { cascade: true })
  @JoinColumn()
  role: RoleEntity;

  @ManyToOne(() => DivisionEntity, { nullable: true, cascade: true })
  @JoinColumn()
  division?: DivisionEntity;
}
