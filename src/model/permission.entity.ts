import { Entity, Column } from 'typeorm';
import { BaseEntity } from 'src/utils/entities';
import { PermissionMethod } from 'src/constant/enum';

@Entity({ name: 'permissions' })
export class PermissionEntity extends BaseEntity {
  @Column()
  module: string;

  @Column()
  method: PermissionMethod;
}
