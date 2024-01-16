import { Exclude, Expose } from 'class-transformer';
import { BaseDto, PagingRequest } from 'src/utils/dto';
import * as dateUtils from 'src/utils/date';
import { ClientAddressEntity } from 'src/model/client-address.entity';
import { IsNotEmpty, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { ClientEntity } from 'src/model/client.entity';

export class PostClientAddressDto extends BaseDto {
  @IsOptional()
  @ApiProperty({ description: 'Company name' })
  name: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Company default address' })
  address: string;

  @IsOptional()
  @ApiProperty({ description: 'Company default address province' })
  province: string;

  @IsOptional()
  @ApiProperty({ description: 'Company default address city' })
  city: string;

  @IsOptional()
  @ApiProperty({ description: 'Company default address district' })
  district: string;

  @IsOptional()
  @ApiProperty({ description: 'Company default address sub district' })
  subDistrict: string;

  @IsOptional()
  @ApiProperty({ description: 'Company default address postal code' })
  postalCode: string;

  @IsOptional()
  @ApiProperty({ description: 'Company default address coordinates' })
  coordinates: number[];

  @IsOptional()
  @ApiProperty({ description: 'Contact email' })
  isDefault: boolean;

  @IsNotEmpty()
  @ApiProperty({ description: 'Address` client' })
  clientId: string;
}

export class PutClientAddressDto extends BaseDto {
  @IsNotEmpty()
  @ApiProperty({ description: 'Company ID' })
  id: string;

  @IsOptional()
  @ApiProperty({ description: 'Company name' })
  name: string;

  @IsOptional()
  @ApiProperty({ description: 'Company default address' })
  address: string;

  @IsOptional()
  @ApiProperty({ description: 'Company default address province' })
  province: string;

  @IsOptional()
  @ApiProperty({ description: 'Company default address city' })
  city: string;

  @IsOptional()
  @ApiProperty({ description: 'Company default address district' })
  district: string;

  @IsOptional()
  @ApiProperty({ description: 'Company default address sub district' })
  subDistrict: string;

  @IsOptional()
  @ApiProperty({ description: 'Company default address postal code' })
  postalCode: string;

  @IsOptional()
  @ApiProperty({ description: 'Company default address coordinates' })
  coordinates: number[];

  @IsOptional()
  @ApiProperty({ description: 'Contact email' })
  isDefault: boolean;

  @IsOptional()
  @ApiProperty({ description: 'Address` client' })
  clientId: string;
}

export class GetClientAddressDto extends PagingRequest {
  @ApiProperty({ description: 'Address client' })
  clientId?: string;
}

@Exclude()
export class ClientAddressDto extends BaseDto {
  constructor(entity: ClientAddressEntity) {
    super();

    this.id = entity.id;
    this.name = entity.name;
    this.address = entity.address;
    this.province = entity.province;
    this.city = entity.city;
    this.district = entity.district;
    this.subDistrict = entity.subDistrict;
    this.postalCode = entity.postalCode;
    this.coordinates = entity.coordinates;
    this.isDefault = entity.isDefault;
    this.createdAt = dateUtils.toString(entity.createdAt);
    this.updatedAt = dateUtils.toString(entity.updatedAt);
  }

  @Expose() id: string;
  @Expose() name: string;
  @Expose() address: string;
  @Expose() province: string;
  @Expose() city: string;
  @Expose() district: string;
  @Expose() subDistrict: string;
  @Expose() postalCode: string;
  @Expose() coordinates: number[];
  @Expose() isDefault: boolean;
  @Expose() createdAt: string;
  @Expose() updatedAt: string;
}

export const dto2entity = async (
  dto: PostClientAddressDto | PutClientAddressDto,
): Promise<ClientAddressEntity> => {
  const entity = new ClientAddressEntity();
  entity.name = dto.name;
  entity.address = dto.address;
  entity.province = dto.province;
  entity.city = dto.city;
  entity.district = dto.district;
  entity.subDistrict = dto.subDistrict;
  entity.postalCode = dto.postalCode;
  entity.coordinates = dto.coordinates;
  entity.isDefault = dto.isDefault;
  if (dto.clientId) {
    entity.client = new ClientEntity();
    entity.client.id = dto.clientId;
  }
  return entity;
};
