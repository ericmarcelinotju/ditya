import { Injectable, Module } from '@nestjs/common';
import { InjectRepository, TypeOrmModule } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ContractEntity } from 'src/model/contract.entity';
import * as dateUtils from 'src/utils/date';
import { contracts } from './data';
import { ClientEntity } from 'src/model/client.entity';

/**
 * Service dealing with contract based operations.
 *
 * @class
 */
@Injectable()
export class ContractSeederService {
  /**
   * Create an instance of class.
   *
   * @constructs
   *
   * @param {Repository<ContractEntity>} contractRepository
   * @param {Repository<ClientEntity>} clientRepository
   *
   */
  constructor(
    @InjectRepository(ContractEntity)
    private readonly contractRepository: Repository<ContractEntity>,
    @InjectRepository(ClientEntity)
    private readonly clientRepository: Repository<ClientEntity>,
  ) {}
  /**
   * Seed all contracts.
   *
   * @function
   */
  create(): Array<Promise<ContractEntity>> {
    return contracts.map(async (contract) => {
      return await this.contractRepository
        .findOneBy({ code: contract.code })
        .then(async (dbContract) => {
          // We check if a contract already exists.
          // If it does don't create a new one.
          if (dbContract) {
            return Promise.resolve(null);
          }

          const entity = new ContractEntity();

          entity.code = contract.code;
          entity.dateFrom = dateUtils.toDate(contract.dateFrom, 'DD MMMM YYYY');
          entity.dateTo = dateUtils.toDate(contract.dateTo, 'DD MMMM YYYY');

          const client = await this.clientRepository.findOneBy({
            code: contract.clientCode,
          });
          entity.client = client;

          if (contract.contractCode) {
            const parentContract = await this.contractRepository.findOneBy({
              code: contract.contractCode,
            });
            entity.contract = parentContract;
          }

          return Promise.resolve(await this.contractRepository.save(entity));
        })
        .catch((error) => Promise.reject(error));
    });
  }
}

/**
 * Import and provide seeder classes for contracts.
 *
 * @module
 */
@Module({
  imports: [TypeOrmModule.forFeature([ClientEntity, ContractEntity])],
  providers: [ContractSeederService],
  exports: [ContractSeederService],
})
export class ContractSeederModule {}
