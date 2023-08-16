import { Injectable, Module } from '@nestjs/common';
import { InjectRepository, TypeOrmModule } from '@nestjs/typeorm';
import { In, Repository } from 'typeorm';
import { RoleEntity } from 'src/model/role.entity';
import { PermissionEntity } from 'src/model/permission.entity';
import { roles } from './data';

/**
 * Service dealing with role based operations.
 *
 * @class
 */
@Injectable()
export class RoleSeederService {
  /**
   * Create an instance of class.
   *
   * @constructs
   *
   * @param {Repository<RoleEntity>} roleRepository
   * @param {Repository<PermissionEntity>} permissionRepository
   */
  constructor(
    @InjectRepository(RoleEntity)
    private readonly roleRepository: Repository<RoleEntity>,
    @InjectRepository(PermissionEntity)
    private readonly permissionRepository: Repository<PermissionEntity>,
  ) {}
  /**
   * Seed all roles.
   *
   * @function
   */
  create(): Array<Promise<RoleEntity>> {
    return roles.map(async (role) => {
      return await this.roleRepository
        .findOneBy({ name: role.name })
        .then(async (dbRole) => {
          // We check if a role already exists.
          // If it does don't create a new one.
          if (dbRole) {
            return Promise.resolve(null);
          }
          const entity = new RoleEntity();

          entity.code = role.code;
          entity.name = role.name;
          entity.description = role.description;

          const permissions = await this.permissionRepository.findBy({
            module: In(role.permissionModules),
          });
          entity.permissions = permissions;

          return Promise.resolve(await this.roleRepository.save(entity));
        })
        .catch((error) => Promise.reject(error));
    });
  }
}

/**
 * Import and provide seeder classes for roles.
 *
 * @module
 */
@Module({
  imports: [TypeOrmModule.forFeature([RoleEntity, PermissionEntity])],
  providers: [RoleSeederService],
  exports: [RoleSeederService],
})
export class RoleSeederModule {}
