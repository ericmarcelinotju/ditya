import { Entity, Column, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { BaseEntity } from 'src/utils/entities';
import { RoleEntity } from './role.entity';
import { DivisionEntity } from './division.entity';

@Entity({ name: 'tb_user' })
export class UserEntity extends BaseEntity {
  @Column({ unique: true })
  username: string;

  @Column({ unique: true })
  phone: string;

  @Column({ unique: true })
  email: string;

  @Column({ nullable: true })
  firstName: string;

  @Column({ nullable: true })
  lastName: string;

  @Column()
  password: string;

  @Column({ nullable: true })
  avatar: string;

  @ManyToOne(() => RoleEntity)
  @JoinColumn()
  role: RoleEntity;

  @ManyToOne(() => DivisionEntity)
  @JoinColumn()
  division: DivisionEntity;
}
