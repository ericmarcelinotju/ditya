import { Entity, Column } from 'typeorm';

@Entity({ name: 'setting' })
export class SettingEntity {
  @Column({ primary: true })
  key: string;

  @Column()
  value: string;
}
