import { Exclude, Expose } from 'class-transformer';
import { BaseDto, PagingRequest } from 'src/utils/dto';
import * as dateUtils from 'src/utils/date';
import { ClientContactEntity } from 'src/model/client-contact.entity';
import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsPhoneNumber,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class PostClientContactDto extends BaseDto {
  @IsNotEmpty()
  @ApiProperty({ description: 'Contact name' })
  name: string;

  @IsOptional()
  @ApiProperty({ description: 'Contact division in the company' })
  division: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Contact phone number' })
  phone_number: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Contact email' })
  email: string;
}

export class PutClientContactDto extends BaseDto {
  @IsNotEmpty()
  @ApiProperty({ description: 'Company ID' })
  id: string;

  @IsOptional()
  @ApiProperty({ description: 'Contact name' })
  name: string;

  @IsOptional()
  @ApiProperty({ description: 'Contact division in the company' })
  division: string;

  @IsOptional()
  @IsPhoneNumber('ID')
  @ApiProperty({ description: 'Contact phone number' })
  phone_number: string;

  @IsOptional()
  @IsEmail()
  @ApiProperty({ description: 'Contact email' })
  email: string;
}

export class GetClientContactDto extends PagingRequest {
  @ApiProperty({ description: 'Contact client' })
  clientId?: string;
}

@Exclude()
export class ClientContactDto extends BaseDto {
  constructor(entity: ClientContactEntity) {
    super();

    this.id = entity.id;
    this.name = entity.name;
    this.division = entity.division;
    this.phone_number = entity.phone_number;
    this.email = entity.email;
    this.created_at = dateUtils.toString(entity.created_at);
    this.updated_at = dateUtils.toString(entity.updated_at);
  }

  @Expose() id: string;
  @Expose() name: string;
  @Expose() division: string;
  @Expose() phone_number: string;
  @Expose() email: string;
  @Expose() created_at: string;
  @Expose() updated_at: string;
}
