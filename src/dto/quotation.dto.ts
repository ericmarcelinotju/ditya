import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional } from 'class-validator';
import { Exclude, Expose } from 'class-transformer';
import { BaseDto, PagingRequest } from 'src/utils/dto';
import { QuotationEntity } from 'src/model/quotation.entity';
import { ProjectDto } from './project.dto';
import {
  PostQuotationProductDto,
  PutQuotationProductDto,
  QuotationProductDto,
} from './quotation-product.dto';
import * as dateUtils from 'src/utils/date';
import { ProjectEntity } from 'src/model/project.entity';
import { QuotationProductEntity } from 'src/model/quotation-product.entity';
import Decimal from 'decimal.js';
import { ProductEntity } from 'src/model/product.entity';

export class PostQuotationDto extends BaseDto {
  @IsNotEmpty()
  @ApiProperty({ description: 'Quotation Code' })
  code: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Quotation start date' })
  startDate: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Quotation end date' })
  endDate: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Quotation project' })
  projectId: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Quotation products' })
  quotationProducts: PostQuotationProductDto[];
}

export class PutQuotationDto extends BaseDto {
  @IsOptional()
  @ApiProperty({ description: 'Quotation Code' })
  code: string;

  @IsOptional()
  @ApiProperty({ description: 'Quotation start date' })
  startDate: string;

  @IsOptional()
  @ApiProperty({ description: 'Quotation end date' })
  endDate: string;

  @IsOptional()
  @ApiProperty({ description: 'Quotation project' })
  projectId: string;

  @IsOptional()
  @ApiProperty({ description: 'Quotation products' })
  quotationProducts: PutQuotationProductDto[];
}

export class GetQuotationDto extends PagingRequest {
  @ApiProperty({ description: 'Quotation project' })
  project_id?: string;

  @ApiProperty({ description: 'Quotation product' })
  product_id?: string;
}

@Exclude()
export class QuotationDto extends BaseDto {
  constructor(entity: QuotationEntity) {
    super();

    this.id = entity.id;
    this.code = entity.code;
    this.startDate = dateUtils.toString(entity.startDate);
    this.endDate = dateUtils.toString(entity.endDate);

    if (entity.project) {
      this.projectId = entity.project.id;
      this.project = new ProjectDto(entity.project);
    }

    if (entity.quotationProducts) {
      this.quotationProducts = [];
      for (let i = 0; i < entity.quotationProducts.length; i++) {
        this.quotationProducts.push(
          new QuotationProductDto(entity.quotationProducts[i]),
        );
      }
    }

    this.createdAt = dateUtils.toString(entity.createdAt);
    this.updatedAt = dateUtils.toString(entity.updatedAt);
  }

  @Expose() id: string;
  @Expose() code: string;
  @Expose() startDate: string;
  @Expose() endDate: string;
  @Expose() projectId: string;
  @Expose() project: ProjectDto;

  @Expose() quotationProducts: QuotationProductDto[];

  @Expose() createdAt: string;
  @Expose() updatedAt: string;
}

export const dto2entity = (
  dto: PostQuotationDto | PutQuotationDto,
): QuotationEntity => {
  const entity = new QuotationEntity();
  entity.code = dto.code;
  entity.startDate = dateUtils.toDate(dto.startDate);
  entity.endDate = dateUtils.toDate(dto.endDate);

  entity.project = new ProjectEntity();
  entity.project.id = dto.projectId;

  const quotationProducts = [];
  if (dto.quotationProducts) {
    for (let i = 0; i < dto.quotationProducts.length; i++) {
      const quotationProduct = new QuotationProductEntity();
      quotationProduct.product = new ProductEntity();
      quotationProduct.product.id = dto.quotationProducts[i].productId;
      quotationProduct.quantity = dto.quotationProducts[i].quantity;
      quotationProduct.price = new Decimal(dto.quotationProducts[i].price);
      quotationProducts.push(quotationProduct);
    }
  }
  entity.quotationProducts = quotationProducts;

  return entity;
};
