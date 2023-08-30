import { Injectable, Module } from '@nestjs/common';
import { InjectRepository, TypeOrmModule } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { hash as bcrypt } from 'bcrypt';
import { UserEntity } from 'src/model/user.entity';
import { RoleEntity } from 'src/model/role.entity';
import * as dateUtils from 'src/utils/date';
import { users } from './data';
import { DivisionEntity } from 'src/model/division.entity';

/**
 * Service dealing with user based operations.
 *
 * @class
 */
@Injectable()
export class UserSeederService {
  /**
   * Create an instance of class.
   *
   * @constructs
   *
   * @param {Repository<UserEntity>} userRepository
   * @param {Repository<RoleEntity>} roleRepository
   * @param {Repository<TheaterEntity>} theaterRepository
   *
   */
  constructor(
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
    @InjectRepository(RoleEntity)
    private readonly roleRepository: Repository<RoleEntity>,
  ) {}
  /**
   * Seed all users.
   *
   * @function
   */
  create(): Array<Promise<UserEntity>> {
    return users.map(async (user) => {
      return await this.userRepository
        .findOneBy({ username: user.username })
        .then(async (dbUser) => {
          // We check if a user already exists.
          // If it does don't create a new one.
          if (dbUser) {
            return Promise.resolve(null);
          }

          const entity = new UserEntity();

          entity.username = user.username;
          entity.email = user.email;
          entity.phone = user.phone;

          const role = await this.roleRepository.findOneByOrFail({
            code: user.role_code,
          });
          entity.role = role;

          const hashedPassword = await bcrypt(user.password, 10);
          entity.password = hashedPassword;

          return Promise.resolve(await this.userRepository.save(entity));
        })
        .catch((error) => Promise.reject(error));
    });
  }
}

/**
 * Import and provide seeder classes for users.
 *
 * @module
 */
@Module({
  imports: [TypeOrmModule.forFeature([UserEntity, RoleEntity, DivisionEntity])],
  providers: [UserSeederService],
  exports: [UserSeederService],
})
export class UserSeederModule {}
