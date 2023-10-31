import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsPhoneNumber,
  IsUrl,
} from 'class-validator';
import { Exclude, Expose } from 'class-transformer';
import { BaseDto, PagingRequest } from 'src/utils/dto';
import * as dateUtils from 'src/utils/date';
import { ClientEntity } from 'src/model/client.entity';
import { ClientAddressDto } from './client-address.dto';
import { ClientContactDto } from './client-contact.dto';

export class PostClientDto extends BaseDto {
  @IsNotEmpty()
  @ApiProperty({ description: 'Company code' })
  code: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Company name' })
  name: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Company Type' })
  company_type: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Purchase Type' })
  purchase_type: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Company credit' })
  credit: number;

  @IsOptional()
  @IsPhoneNumber('ID')
  @ApiProperty({ description: 'Company phone number' })
  phone_number: string;

  @IsOptional()
  @IsEmail()
  @ApiProperty({ description: 'Company email' })
  email: string;

  @IsOptional()
  @IsUrl()
  @ApiProperty({ description: 'Company website' })
  website: string;
}

export class PutClientDto extends BaseDto {
  @IsNotEmpty()
  @ApiProperty({ description: 'Company code' })
  code: string;

  @IsOptional()
  @ApiProperty({ description: 'Company name' })
  name: string;

  @IsOptional()
  @ApiProperty({ description: 'Company Type' })
  company_type: string;

  @IsOptional()
  @ApiProperty({ description: 'Purchase Type' })
  purchase_type: string;

  @IsOptional()
  @ApiProperty({ description: 'Company credit' })
  credit: number;

  @IsOptional()
  @IsPhoneNumber('ID')
  @ApiProperty({ description: 'Company phone number' })
  phone_number: string;

  @IsOptional()
  @IsEmail()
  @ApiProperty({ description: 'Company email' })
  email: string;

  @IsOptional()
  @IsUrl()
  @ApiProperty({ description: 'Company website' })
  website: string;
}

export class GetClientDto extends PagingRequest {}

@Exclude()
export class ClientDto extends BaseDto {
  constructor(entity: ClientEntity) {
    super();

    this.id = entity.id;
    this.code = entity.code;
    this.name = entity.name;
    this.company_type = entity.company_type;
    this.purchase_type = entity.purchase_type;
    this.credit = entity.credit;
    this.phone_number = entity.phone_number;
    this.email = entity.email;
    this.website = entity.website;
    if (entity.addresses) {
      this.addresses = entity.addresses
        ? entity.addresses.map((address) => new ClientAddressDto(address))
        : [];
    }

    if (entity.contacts) {
      this.contacts = entity.contacts
        ? entity.contacts.map((contact) => new ClientContactDto(contact))
        : [];
    }
    if (entity.contracts) this.haveContract = entity.contracts.length > 0;

    this.createdAt = dateUtils.toString(entity.createdAt);
    this.updatedAt = dateUtils.toString(entity.updatedAt);
  }

  @Expose() id: string;
  @Expose() code: string;
  @Expose() name: string;
  @Expose() company_type: string;
  @Expose() purchase_type: string;
  @Expose() credit: number;
  @Expose() phone_number: string;
  @Expose() email: string;
  @Expose() website: string;
  @Expose() haveContract: boolean;
  @Expose() addresses: ClientAddressDto[];
  @Expose() contacts: ClientContactDto[];
  @Expose() createdAt: string;
  @Expose() updatedAt: string;
}

export const dto2entity = async (
  dto: PostClientDto | PutClientDto,
): Promise<ClientEntity> => {
  const entity = new ClientEntity();
  entity.code = dto.code;
  entity.name = dto.name;
  entity.company_type = dto.company_type;
  entity.purchase_type = dto.purchase_type;
  entity.credit = dto.credit;
  entity.phone_number = dto.phone_number;
  entity.email = dto.email;
  entity.website = dto.website;

  return entity;
};
