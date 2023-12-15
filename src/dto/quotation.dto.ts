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
import { ProductEntity } from 'src/model/product.entity';
import { ProductTierEntity } from 'src/model/product-tier.entity';
import { UserDto } from './user.dto';
import { QuotationStatus, QuotationType } from 'src/constant/enum';
import Decimal from 'decimal.js';

export class PostQuotationDto extends BaseDto {
  @IsNotEmpty()
  @ApiProperty({ description: 'Quotation Code' })
  code: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Quotation type' })
  type: QuotationType;

  @IsNotEmpty()
  @ApiProperty({ description: 'Quotation active date range from' })
  dateFrom: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Quotation active date range to' })
  dateTo: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Quotation project' })
  projectId: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Quotation products' })
  quotationProducts: PostQuotationProductDto[];

  @IsOptional()
  @ApiProperty({
    type: 'string',
    format: 'binary',
    description: 'Quotation attachment',
  })
  attachment?: string;
}

export class PutQuotationDto extends BaseDto {
  @IsOptional()
  @ApiProperty({ description: 'Quotation Code' })
  code: string;

  @IsOptional()
  @ApiProperty({ description: 'Quotation type' })
  type: QuotationType;

  @IsOptional()
  @ApiProperty({ description: 'Quotation active date range from' })
  dateFrom: string;

  @IsOptional()
  @ApiProperty({ description: 'Quotation active date range to' })
  dateTo: string;

  @IsOptional()
  @ApiProperty({ description: 'Quotation project' })
  projectId: string;

  @IsOptional()
  @ApiProperty({ description: 'Quotation products' })
  quotationProducts: PutQuotationProductDto[];

  @IsOptional()
  @ApiProperty({
    type: 'string',
    format: 'binary',
    description: 'Quotation attachment',
  })
  attachment?: string;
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
    this.type = entity.type;
    this.dateFrom = entity.dateFrom;
    this.dateFromDisplay = dateUtils.toString(entity.dateFrom);
    this.dateTo = entity.dateTo;
    this.dateToDisplay = dateUtils.toString(entity.dateTo);
    this.attachment = entity.attachment;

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

    this.status = entity.status;
    if (entity.approvedBy) {
      this.approvedBy = new UserDto(entity.approvedBy);
    }
    if (entity.createdBy) {
      this.createdBy = new UserDto(entity.createdBy);
    }
    this.approvalAttachment = entity.approvalAttachment;

    this.revision = entity.revision;

    this.createdAt = dateUtils.toString(entity.createdAt);
    this.updatedAt = dateUtils.toString(entity.updatedAt);
  }

  @Expose() id: string;
  @Expose() code: string;
  @Expose() type: string;
  @Expose() dateFrom: Date;
  @Expose() dateFromDisplay: string;
  @Expose() dateTo: Date;
  @Expose() dateToDisplay: string;
  @Expose() projectId: string;
  @Expose() project: ProjectDto;
  @Expose() attachment?: string;

  @Expose() quotationProducts: QuotationProductDto[];

  @Expose() status: QuotationStatus;

  @Expose() createdBy?: UserDto;
  @Expose() approvedBy?: UserDto;
  @Expose() approvalAttachment?: string;

  @Expose() revision: number;

  @Expose() createdAt: string;
  @Expose() updatedAt: string;
}

export const dto2entity = (
  dto: PostQuotationDto | PutQuotationDto,
): QuotationEntity => {
  const entity = new QuotationEntity();
  entity.code = dto.code;
  entity.type = dto.type;
  entity.dateFrom = dateUtils.toDate(dto.dateFrom);
  entity.dateTo = dateUtils.toDate(dto.dateTo);
  entity.attachment = dto.attachment;

  entity.project = new ProjectEntity();
  entity.project.id = dto.projectId;

  const quotationProducts = [];
  if (dto.quotationProducts) {
    for (let i = 0; i < dto.quotationProducts.length; i++) {
      const quotationProductJson = JSON.parse(
        dto.quotationProducts[i] as unknown as string,
      );

      const quotationProduct = new QuotationProductEntity();
      quotationProduct.product = new ProductEntity();
      quotationProduct.product.id = quotationProductJson.productId;

      quotationProduct.tier = new ProductTierEntity();
      quotationProduct.tier.id = quotationProductJson.tierId;

      quotationProduct.quantity = quotationProductJson.quantity;
      quotationProduct.price = new Decimal(quotationProductJson.price);
      quotationProducts.push(quotationProduct);
    }
  }
  entity.quotationProducts = quotationProducts;

  return entity;
};
