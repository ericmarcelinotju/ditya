import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ClientEntity } from 'src/model/client.entity';
import { ClientController } from './client.controller';
import { ClientService } from './client.service';
import { ClientContactEntity } from 'src/model/client-contact.entity';
import { ClientAddressEntity } from 'src/model/client-address.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      ClientEntity,
      ClientContactEntity,
      ClientAddressEntity,
    ]),
  ],
  controllers: [ClientController],
  providers: [ClientService],
  exports: [ClientService],
})
export class ClientModule {}
