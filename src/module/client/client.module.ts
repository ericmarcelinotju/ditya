import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ClientEntity } from 'src/model/client.entity';
import { ClientContactEntity } from 'src/model/client-contact.entity';
import { ClientAddressEntity } from 'src/model/client-address.entity';
import { ClientController } from './client.controller';
import { ClientService } from './client.service';
import { ClientAddressController } from './address/address.controller';
import { ClientAddressService } from './address/address.service';
import { ClientContactController } from './contact/contact.controller';
import { ClientContactService } from './contact/contact.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      ClientEntity,
      ClientContactEntity,
      ClientAddressEntity,
    ]),
  ],
  controllers: [
    ClientController,
    ClientAddressController,
    ClientContactController,
  ],
  providers: [ClientService, ClientAddressService, ClientContactService],
  exports: [ClientService, ClientAddressService, ClientContactService],
})
export class ClientModule {}
