import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from 'src/utils/entities';
import { VariantCategoryEntity } from './variant-category.entity';
import { UserEntity } from './user.entity';
import { DivisionEntity } from './division.entity';

@Entity({ name: 'notification' })
export class NotificationEntity extends BaseEntity {
  @Column()
  date: Date;

  @Column({ nullable: true })
  type: string;

  @Column({ nullable: true })
  link: string;

  @Column({ nullable: true })
  message: string;

  @Column({ nullable: true })
  title: string;

  @Column({ nullable: true })
  note: string;

  @Column()
  read: boolean;

  @ManyToOne(() => UserEntity, { nullable: true })
  @JoinColumn()
  user: UserEntity;

  @ManyToOne(() => DivisionEntity, { nullable: true })
  @JoinColumn()
  division: DivisionEntity;
}
