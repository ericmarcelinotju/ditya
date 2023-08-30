import { ApiProperty } from '@nestjs/swagger';
import {
  IsNotEmpty,
  IsOptional,
} from 'class-validator';
import { Exclude, Expose } from 'class-transformer';
import { BaseDto, PagingRequest } from 'src/utils/dto';
import { DivisionEntity } from 'src/model/division.entity';
import * as dateUtils from 'src/utils/date';
import { ClientEntity } from 'src/model/client.entity';

export class PostClientDto extends BaseDto {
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
  @ApiProperty({ description: 'Company business unit' })
  business_unit: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Company credit' })
  credit: number;

  @IsOptional()
  @ApiProperty({ description: 'Company ticket' })
  ticket_no: string;

  @IsOptional()
  @ApiProperty({ description: 'Company coordinates' })
  field_coordiante: string;

}

export class PutClientDto extends BaseDto {
  @IsNotEmpty()
  @ApiProperty({ description: 'Company ID' })
  id: string;
  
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
  @ApiProperty({ description: 'Company business unit' })
  business_unit: string;

  @IsOptional()
  @ApiProperty({ description: 'Company credit' })
  credit: number;

  @IsOptional()
  @ApiProperty({ description: 'Company ticket' })
  ticket_no: string;

  @IsOptional()
  @ApiProperty({ description: 'Company coordinates' })
  field_coordiante: string;}

export class GetClientDto extends PagingRequest {}

@Exclude()
export class ClientDto extends BaseDto {
  constructor(entity: ClientEntity) {
    super();

    this.id = entity.id;
    this.name = entity.name;
    this.company_type = entity.company_type;
    this.purchase_type = entity.purchase_type;
    this.credit = entity.credit;
    this.ticket_no = entity.ticket_no;
    this.field_coordiante = entity.field_coordinate;
    this.createdAt = dateUtils.toString(entity.createdAt);
    this.updatedAt = dateUtils.toString(entity.updatedAt);
  }

  @Expose() id: string;
  @Expose() name: string;
  @Expose() company_type: string;
  @Expose() purchase_type: string;
  @Expose() business_unit: string;
  @Expose() credit:number;
  @Expose() ticket_no: string;
  @Expose() field_coordiante: string;
  @Expose() createdAt: string;
  @Expose() updatedAt: string;
}

export const dto2entity = async (
  dto: PostClientDto | PutClientDto,
): Promise<ClientEntity> => {
  const entity = new ClientEntity();
  entity.name = dto.name;
  entity.company_type = dto.company_type;
  entity.purchase_type = dto.purchase_type;
  entity.business_unit = dto.business_unit;
  entity.credit = dto.credit;
  entity.ticket_no = dto.ticket_no;
  entity.field_coordinate = dto.field_coordiante;

  return entity;
};
