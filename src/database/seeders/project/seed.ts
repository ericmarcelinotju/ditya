import { Injectable, Module } from '@nestjs/common';
import { InjectRepository, TypeOrmModule } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { projects } from './data';
import { ProjectEntity } from 'src/model/project.entity';
import { UserEntity } from 'src/model/user.entity';
import { ClientEntity } from 'src/model/client.entity';
import { ProjectCostEntity } from 'src/model/project-cost.entity';
import { ProjectUpdateEntity } from 'src/model/project-update.entity';
import { toDate } from 'src/utils/date';
import { ProjectTaskEntity } from 'src/model/project-task.entity';
import { QuotationEntity } from 'src/model/quotation.entity';
import { QuotationProductEntity } from 'src/model/quotation-product.entity';
import { ProductTierEntity } from 'src/model/product-tier.entity';
import { ProductEntity } from 'src/model/product.entity';
import { ProductCategoryEntity } from 'src/model/product-category.entity';
import { VariantEntity } from 'src/model/variant.entity';
import { VariantCategoryEntity } from 'src/model/variant-category.entity';
import { ContractEntity } from 'src/model/contract.entity';

/**
 * Service dealing with project based operations.
 *
 * @class
 */
@Injectable()
export class ProjectSeederService {
  /**
   * Create an instance of class.
   *
   * @constructs
   *
   * @param {Repository<ProjectEntity>} projectRepository
   *
   */
  constructor(
    @InjectRepository(ProjectEntity)
    private readonly projectRepository: Repository<ProjectEntity>,
    @InjectRepository(ProjectCostEntity)
    private readonly projectCostRepository: Repository<ProjectCostEntity>,
    @InjectRepository(ProjectUpdateEntity)
    private readonly projectUpdateRepository: Repository<ProjectUpdateEntity>,
    @InjectRepository(UserEntity)
    private readonly userRepository: Repository<UserEntity>,
    @InjectRepository(ClientEntity)
    private readonly clientRepository: Repository<ClientEntity>,
    @InjectRepository(ProjectTaskEntity)
    private readonly projectTaskRepository: Repository<ProjectTaskEntity>,
  ) {}
  /**
   * Seed all projects.
   *
   * @function
   */
  create(): Array<Promise<ProjectEntity>> {
    return projects.map(async (project) => {
      return await this.projectRepository
        .findOneBy({ code: project.code })
        .then(async (dbProject) => {
          // We check if a project already exists.
          // If it does don't create a new one.
          if (dbProject) {
            return Promise.resolve(null);
          }

          const entity = new ProjectEntity();

          entity.name = project.name;
          entity.code = project.code;
          entity.description = project.description;
          entity.status = project.status;
          entity.source = project.source;

          const user = await this.userRepository.findOneByOrFail({
            username: project.user_username,
          });
          entity.user = user;

          const client = await this.clientRepository.findOneByOrFail({
            code: project.client_code,
          });
          entity.client = client;
          if (project.updates) {
            const promises = project.updates.map(async (update) => {
              const updateEntity = new ProjectUpdateEntity();

              updateEntity.status = update.status;
              updateEntity.note = update.note;
              updateEntity.date = toDate(update.date, 'DD MMMM YYYY');

              const user = await this.userRepository.findOneByOrFail({
                username: update.user_username,
              });
              updateEntity.user = user;

              return updateEntity;
            });
            entity.updates = await Promise.all(promises);

            await this.projectUpdateRepository.insert(entity.updates);
          }

          if (project.costs) {
            entity.costs = project.costs.map((cost) => {
              const costEntity = new ProjectCostEntity();

              costEntity.name = cost.name;
              costEntity.description = cost.description;
              costEntity.date = toDate(cost.date, 'DD MMMM YYYY');

              return costEntity;
            });

            await this.projectCostRepository.insert(entity.costs);
          }

          if (project.tasks) {
            entity.tasks = project.tasks.map((task) => {
              const taskEntity = new ProjectTaskEntity();

              taskEntity.name = task.name;
              taskEntity.description = task.description;
              taskEntity.date = toDate(task.date, 'DD MMMM YYYY');
              taskEntity.attendees = task.attendees;
              taskEntity.picture = task.picture;
              taskEntity.attachment = task.attachment;
              taskEntity.isFinish = task.isFinish;

              return taskEntity;
            });
            await this.projectTaskRepository.insert(entity.tasks);
          }

          return Promise.resolve(await this.projectRepository.save(entity));
        })
        .catch((error) => Promise.reject(error));
    });
  }
}

/**
 * Import and provide seeder classes for projects.
 *
 * @module
 */
@Module({
  imports: [
    TypeOrmModule.forFeature([
      ProjectEntity,
      ProjectCostEntity,
      ProjectUpdateEntity,
      UserEntity,
      ClientEntity,
      ContractEntity,
      ProjectTaskEntity,
      QuotationEntity,
      QuotationProductEntity,
      ProductTierEntity,
      ProductEntity,
      ProductCategoryEntity,
      VariantEntity,
      VariantCategoryEntity,
    ]),
  ],
  providers: [ProjectSeederService],
  exports: [ProjectSeederService],
})
export class ProjectSeederModule {}
