import { Injectable, Module } from '@nestjs/common';
import { InjectRepository, TypeOrmModule } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RoleEntity } from 'src/model/role.entity';
import { divisions } from './data';
import { DivisionEntity } from 'src/model/division.entity';

/**
 * Service dealing with division based operations.
 *
 * @class
 */
@Injectable()
export class DivisionSeederService {
  /**
   * Create an instance of class.
   *
   * @constructs
   *
   * @param {Repository<DivisionEntity>} divisionRepository
   *
   */
  constructor(
    @InjectRepository(DivisionEntity)
    private readonly divisionRepository: Repository<DivisionEntity>,
  ) {}
  /**
   * Seed all divisions.
   *
   * @function
   */
  create(): Array<Promise<DivisionEntity>> {
    return divisions.map(async (division) => {
      return await this.divisionRepository
        .findOneBy({ number: division.number })
        .then(async (dbDivision) => {
          // We check if a division already exists.
          // If it does don't create a new one.
          if (dbDivision) {
            return Promise.resolve(null);
          }

          const entity = new DivisionEntity();

          entity.name = division.name;
          entity.number = division.number;

          return Promise.resolve(await this.divisionRepository.save(entity));
        })
        .catch((error) => Promise.reject(error));
    });
  }
}

/**
 * Import and provide seeder classes for divisions.
 *
 * @module
 */
@Module({
  imports: [
    TypeOrmModule.forFeature([DivisionEntity, RoleEntity, DivisionEntity]),
  ],
  providers: [DivisionSeederService],
  exports: [DivisionSeederService],
})
export class DivisionSeederModule {}
