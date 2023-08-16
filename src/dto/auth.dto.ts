import { Exclude, Expose } from 'class-transformer';
import { BaseDto } from 'src/utils/dto';
import { UserDto } from './user.dto';

@Exclude()
export class AuthDto extends BaseDto {
  constructor(entity: UserDto) {
    super();

    this.id = entity.id;
    this.username = entity.username;
    this.phone = entity.phone;
    this.email = entity.email;
    this.firstName = entity.firstName;
    this.lastName = entity.lastName;
    if (entity.role) {
      this.roleName = entity.role.name;
      this.permissions = entity.role.permissions.map(
        (perm) => `${perm.module}: ${perm.method}`,
      );
    }
  }

  @Expose() id: string;
  @Expose() username: string;
  @Expose() phone: string;
  @Expose() email: string;
  @Expose() firstName: string;
  @Expose() lastName: string;
  @Expose() roleName: string;
  @Expose() permissions: string[];
}
