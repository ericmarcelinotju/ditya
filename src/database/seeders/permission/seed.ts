import { Injectable, Module } from '@nestjs/common';
import { InjectRepository, TypeOrmModule } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PermissionEntity } from 'src/model/permission.entity';
import { PermissionMethod } from 'src/constant/enum';
import { crudPermissions } from './data';

/**
 * Service dealing with permission based operations.
 *
 * @class
 */
@Injectable()
export class PermissionSeederService {
  /**
   * Create an instance of class.
   *
   * @constructs
   *
   * @param {Repository<PermissionEntity>} permissionRepository
   */
  constructor(
    @InjectRepository(PermissionEntity)
    private readonly permissionRepository: Repository<PermissionEntity>,
  ) {}
  /**
   * Seed all permissions.
   *
   * @function
   */
  create(): Array<Promise<PermissionEntity>> {
    return crudPermissions.map(async (crudPermission) => {
      return await this.permissionRepository
        .findOneBy({ module: crudPermission.module })
        .then(async (dbPermission) => {
          // We check if a permission already exists.
          // If it does don't create a new one.
          if (dbPermission) {
            return Promise.resolve(null);
          }

          let promises = [];
          if (crudPermission.method) {
            for (let i = 0; i < crudPermission.method.length; i++) {
              promises.push(
                this.permissionRepository.save({
                  module: crudPermission.module,
                  method: crudPermission.method[i],
                }),
              );
            }
          } else {
            promises = [
              this.permissionRepository.save({
                module: crudPermission.module,
                method: PermissionMethod.POST,
              }),
              this.permissionRepository.save({
                module: crudPermission.module,
                method: PermissionMethod.GET,
              }),
              this.permissionRepository.save({
                module: crudPermission.module,
                method: PermissionMethod.PUT,
              }),
              this.permissionRepository.save({
                module: crudPermission.module,
                method: PermissionMethod.DELETE,
              }),
            ];
          }

          return Promise.resolve(await Promise.all(promises));
        })
        .catch((error) => Promise.reject(error));
    });
  }
}

/**
 * Import and provide seeder classes for permissions.
 *
 * @module
 */
@Module({
  imports: [TypeOrmModule.forFeature([PermissionEntity])],
  providers: [PermissionSeederService],
  exports: [PermissionSeederService],
})
export class PermissionSeederModule {}
