import { Injectable } from '@nestjs/common';
import { PermissionSeederService } from './permission/seed';
import { RoleSeederService } from './role/seed';
import { UserSeederService } from './user/seed';

@Injectable()
export class Seeder {
  constructor(
    private readonly userSeederService: UserSeederService,
    private readonly roleSeederService: RoleSeederService,
    private readonly permissionSeederService: PermissionSeederService,
  ) {}
  async seed() {
    try {
      await this.permissions();
      console.debug('Successfuly completed seeding permissions...');
    } catch (err) {
      console.error('Failed seeding permissions...', err);
    }

    try {
      await this.roles();
      console.debug('Successfuly completed seeding roles...');
    } catch (err) {
      console.error('Failed seeding roles...', err);
    }

    try {
      await this.users();
      console.debug('Successfuly completed seeding users...');
    } catch (err) {
      console.error('Failed seeding users...', err);
    }

    return;
  }

  async users() {
    return await Promise.all(this.userSeederService.create())
      .then((createdUsers) => {
        // Can also use this.logger.verbose('...');
        console.debug(
          `No. of users created : ${
            createdUsers.filter((nullValueOrCreated) => nullValueOrCreated)
              .length
          }`,
        );
        return Promise.resolve(true);
      })
      .catch((error) => Promise.reject(error));
  }

  async roles() {
    return await Promise.all(this.roleSeederService.create())
      .then((createdRoles) => {
        // Can also use this.logger.verbose('...');
        console.debug(
          'No. of roles created : ' +
            // Remove all null values and return only created users.
            createdRoles.filter((nullValueOrCreated) => nullValueOrCreated)
              .length,
        );
        return Promise.resolve(true);
      })
      .catch((error) => Promise.reject(error));
  }

  async permissions() {
    return await Promise.all(this.permissionSeederService.create())
      .then((createdPermissions) => {
        // Can also use this.logger.verbose('...');
        console.debug(
          'No. of permissions created : ' +
            // Remove all null values and return only created users.
            createdPermissions.filter(
              (nullValueOrCreated) => nullValueOrCreated,
            ).length,
        );
        return Promise.resolve(true);
      })
      .catch((error) => Promise.reject(error));
  }
}
