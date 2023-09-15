import { Exclude, Expose } from 'class-transformer';
import { BaseDto, PagingRequest } from 'src/utils/dto';
import * as dateUtils from 'src/utils/date';
import { ClientAddressEntity } from 'src/model/client-address.entity';
import { IsNotEmpty, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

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
  sub_district: string;

  @IsOptional()
  @ApiProperty({ description: 'Company default address postal code' })
  postal_code: string;

  @IsOptional()
  @ApiProperty({ description: 'Company default address coordinates' })
  coordinates: number[];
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
  sub_district: string;

  @IsOptional()
  @ApiProperty({ description: 'Company default address postal code' })
  postal_code: string;

  @IsOptional()
  @ApiProperty({ description: 'Company default address coordinates' })
  coordinates: number[];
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
    this.sub_district = entity.sub_district;
    this.postal_code = entity.postal_code;
    this.coordinates = entity.coordinates;
    this.is_default = entity.is_default;
    this.created_at = dateUtils.toString(entity.created_at);
    this.updated_at = dateUtils.toString(entity.updated_at);
  }

  @Expose() id: string;
  @Expose() name: string;
  @Expose() address: string;
  @Expose() province: string;
  @Expose() city: string;
  @Expose() district: string;
  @Expose() sub_district: string;
  @Expose() postal_code: string;
  @Expose() coordinates: number[];
  @Expose() is_default: boolean;
  @Expose() created_at: string;
  @Expose() updated_at: string;
}
