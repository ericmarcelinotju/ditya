import { Injectable } from '@nestjs/common';
import { PermissionSeederService } from './permission/seed';
import { RoleSeederService } from './role/seed';
import { UserSeederService } from './user/seed';
import { DivisionSeederService } from './division/seed';
import { ClientSeederService } from './client/seed';
import { ProjectSeederService } from './project/seed';

interface SeederService {
  create();
}

@Injectable()
export class Seeder {
  constructor(
    private readonly clientSeederService: ClientSeederService,
    private readonly projectSeederService: ProjectSeederService,
    private readonly divisionSeederService: DivisionSeederService,
    private readonly permissionSeederService: PermissionSeederService,
    private readonly roleSeederService: RoleSeederService,
    private readonly userSeederService: UserSeederService,
  ) {}
  async seed() {
    try {
      await this.doSeed('permission', this.permissionSeederService);
      console.debug('Successfuly completed seeding permissions...');
    } catch (err) {
      console.error('Failed seeding permissions...', err);
    }

    try {
      await this.doSeed('role', this.roleSeederService);
      console.debug('Successfuly completed seeding roles...');
    } catch (err) {
      console.error('Failed seeding roles...', err);
    }

    try {
      await this.doSeed('user', this.userSeederService);
      console.debug('Successfuly completed seeding users...');
    } catch (err) {
      console.error('Failed seeding users...', err);
    }

    try {
      await this.doSeed('division', this.divisionSeederService);
      console.debug('Successfuly completed seeding divisions...');
    } catch (err) {
      console.error('Failed seeding divisions...', err);
    }

    try {
      await this.doSeed('client', this.clientSeederService);
      console.debug('Successfuly completed seeding clients...');
    } catch (err) {
      console.error('Failed seeding clients...', err);
    }

    try {
      await this.doSeed('project', this.projectSeederService);
      console.debug('Successfuly completed seeding projects...');
    } catch (err) {
      console.error('Failed seeding projects...', err);
    }

    return;
  }

  async doSeed(moduleName: string, service: SeederService) {
    return await Promise.all(service.create())
      .then((createdRows) => {
        // Can also use this.logger.verbose('...');
        console.debug(
          `No. of ${moduleName} created : ${
            createdRows.filter((nullValueOrCreated) => nullValueOrCreated)
              .length
          }`,
        );
        return Promise.resolve(true);
      })
      .catch((error) => Promise.reject(error));
  }
}
