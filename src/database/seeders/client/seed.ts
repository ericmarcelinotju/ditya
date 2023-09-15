import { Injectable, Module } from '@nestjs/common';
import { InjectRepository, TypeOrmModule } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RoleEntity } from 'src/model/role.entity';
import { clients } from './data';
import { ClientEntity } from 'src/model/client.entity';
import { ClientAddressEntity } from 'src/model/client-address.entity';
import { ClientContactEntity } from 'src/model/client-contact.entity';

/**
 * Service dealing with client based operations.
 *
 * @class
 */
@Injectable()
export class ClientSeederService {
  /**
   * Create an instance of class.
   *
   * @constructs
   *
   * @param {Repository<ClientEntity>} clientRepository
   *
   */
  constructor(
    @InjectRepository(ClientEntity)
    private readonly clientRepository: Repository<ClientEntity>,
    @InjectRepository(ClientAddressEntity)
    private readonly clientAddressRepository: Repository<ClientAddressEntity>,
    @InjectRepository(ClientContactEntity)
    private readonly clientContactRepository: Repository<ClientContactEntity>,
  ) {}
  /**
   * Seed all clients.
   *
   * @function
   */
  create(): Array<Promise<ClientEntity>> {
    return clients.map(async (client) => {
      return await this.clientRepository
        .findOneBy({ code: client.code })
        .then(async (dbClient) => {
          // We check if a client already exists.
          // If it does don't create a new one.
          if (dbClient) {
            return Promise.resolve(null);
          }

          const entity = new ClientEntity();

          entity.name = client.name;
          entity.code = client.code;
          entity.company_type = client.company_type;
          entity.purchase_type = client.purchase_type;
          entity.credit = client.credit;
          entity.phone_number = client.phone_number;
          entity.email = client.email;
          entity.website = client.website;

          if (client.addresses) {
            entity.addresses = client.addresses.map((address) => {
              const addressEntity = new ClientAddressEntity();

              addressEntity.name = address.name;
              addressEntity.address = address.address;
              addressEntity.province = address.province;
              addressEntity.city = address.city;
              addressEntity.district = address.district;
              addressEntity.sub_district = address.sub_district;
              addressEntity.postal_code = address.postal_code;
              addressEntity.coordinates = address.coordinates;
              addressEntity.is_default = address.is_default === true;

              return addressEntity;
            });

            await this.clientAddressRepository.insert(entity.addresses);
          }

          if (client.contacts) {
            entity.contacts = client.contacts.map((contact) => {
              const contactEntity = new ClientContactEntity();

              contactEntity.name = contact.name;
              contactEntity.division = contact.division;
              contactEntity.phone_number = contact.phone_number;
              contactEntity.email = contact.email;

              return contactEntity;
            });
            await this.clientContactRepository.insert(entity.contacts);
          }

          return Promise.resolve(await this.clientRepository.save(entity));
        })
        .catch((error) => Promise.reject(error));
    });
  }
}

/**
 * Import and provide seeder classes for clients.
 *
 * @module
 */
@Module({
  imports: [
    TypeOrmModule.forFeature([
      ClientEntity,
      ClientAddressEntity,
      ClientContactEntity,
    ]),
  ],
  providers: [ClientSeederService],
  exports: [ClientSeederService],
})
export class ClientSeederModule {}
