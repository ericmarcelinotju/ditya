import { IsNotEmpty, IsOptional } from 'class-validator';
import { Exclude, Expose } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';
import Decimal from 'decimal.js';
import * as dateUtils from 'src/utils/date';
import { BaseDto, PagingRequest } from 'src/utils/dto';
import { formatCurrency } from 'src/utils/string';
import { ProductEntity } from 'src/model/product.entity';
import { ProductCategoryDto } from './product-category.dto';
import { ProductCategoryEntity } from 'src/model/product-category.entity';
import { config } from 'src/config';
import { ProductVariantDto, VariantDto } from './variant.dto';
import {
  PostProductTierDto,
  ProductTierDto,
  PutProductTierDto,
} from './product-tier.dto';
import { ProductTierEntity } from 'src/model/product-tier.entity';
import { VariantEntity } from 'src/model/variant.entity';
import { ProductSource } from 'src/constant/enum';

export class PostProductDto extends BaseDto {
  @IsOptional()
  @ApiProperty({ description: 'Product code' })
  code: string;

  @IsOptional()
  @ApiProperty({ description: 'Product no' })
  no: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product name' })
  name: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product sku' })
  sku: string;

  @IsOptional()
  @ApiProperty({ description: 'Product UnitCode' })
  unitCode: string;

  @IsOptional()
  @ApiProperty({ description: 'Product contain' })
  contain: string;

  @IsOptional()
  @ApiProperty({ description: 'Product unit' })
  unit: string;

  @IsOptional()
  @ApiProperty({ description: 'Product source' })
  source: ProductSource;

  @IsOptional()
  @ApiProperty({ description: 'Product hsCode' })
  hsCode: string;

  @IsOptional()
  @ApiProperty({ description: 'Product tariff BM' })
  bmTariff: number;

  @IsOptional()
  @ApiProperty({ description: 'Product rateCOGS' })
  rateCOGS: number;

  @IsOptional()
  @ApiProperty({ description: 'Product insurance' })
  insurance: number;

  @IsOptional()
  @ApiProperty({ description: 'Product freight' })
  freight: number;

  @IsOptional()
  @ApiProperty({ description: 'Product BM Duty' })
  bmDuty: number;

  @IsOptional()
  @ApiProperty({ description: 'Product ppn' })
  ppn: number;

  @IsOptional()
  @ApiProperty({ description: 'Product pph22' })
  pph22: number;

  @IsOptional()
  @ApiProperty({ description: 'Product repack' })
  repack: number;

  @IsOptional()
  @ApiProperty({ description: 'Product others' })
  others: number;

  @IsOptional()
  @ApiProperty({ description: 'Product sub total' })
  subTotal: number;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product cogs' })
  cogs: number;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product publishPrice' })
  publishPrice: number;

  @ApiProperty({ description: 'Product stock' })
  stock: number;

  @ApiProperty({ description: 'Product purchase price' })
  cost: number;

  @ApiProperty({ description: 'Product price list' })
  price: number;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product category' })
  categoryId: string;

  @ApiProperty({ description: 'Product Tier' })
  tiers: PostProductTierDto[];

  @IsOptional()
  @ApiProperty({ description: 'Product Variants' })
  variants: ProductVariantDto[][];

  @IsOptional()
  @ApiProperty({ description: 'Product Variants' })
  entryDate: string;

  @IsOptional()
  @ApiProperty({ description: 'Product Variants' })
  expDate: string;

  @IsOptional()
  @ApiProperty({ description: 'Product Variants' })
  batchNumber: string;
}

export class ConfirmProductDto extends BaseDto {
  @IsOptional()
  @ApiProperty({ description: 'Product Error' })
  error: string;

  @IsOptional()
  @ApiProperty({ description: 'Product Code' })
  code: string;

  @IsOptional()
  @ApiProperty({ description: 'Product no' })
  no: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product name' })
  name: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product sku' })
  sku: string;

  @IsOptional()
  @ApiProperty({ description: 'Product UnitCode' })
  unitCode: string;

  @IsOptional()
  @ApiProperty({ description: 'Product contain' })
  contain: string;

  @IsOptional()
  @ApiProperty({ description: 'Product unit' })
  unit: string;

  @IsOptional()
  @ApiProperty({ description: 'Product source' })
  source: ProductSource;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product hsCode' })
  hsCode: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product tariff BM' })
  bmTariff: number;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product rateCOGS' })
  rateCOGS: number;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product insurance' })
  insurance: number;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product freight' })
  freight: number;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product BM Duty' })
  bmDuty: number;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product ppn' })
  ppn: number;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product pph22' })
  pph22: number;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product repack' })
  repack: number;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product others' })
  others: number;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product sub total' })
  subTotal: number;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product cogs' })
  cogs: number;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product publishPrice' })
  publishPrice: number;

  @ApiProperty({ description: 'Product stock' })
  stock: number;

  @ApiProperty({ description: 'Product purchase price' })
  cost: number;

  @ApiProperty({ description: 'Product price list' })
  price: number;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product category' })
  categoryId: string;

  @ApiProperty({ description: 'Product Tier' })
  tiers: PostProductTierDto[];

  @IsOptional()
  @ApiProperty({ description: 'Product Variants' })
  variants: ProductVariantDto[][];

  @IsOptional()
  @ApiProperty({ description: 'Product Variants' })
  entryDate: string;

  @IsOptional()
  @ApiProperty({ description: 'Product Variants' })
  expDate: string;

  @IsOptional()
  @ApiProperty({ description: 'Product Variants' })
  batchNumber: string;
}

export class PutProductDto extends BaseDto {
  @IsOptional()
  @ApiProperty({ description: 'Product code' })
  code: string;

  @IsOptional()
  @ApiProperty({ description: 'Product no' })
  no: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product name' })
  name: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product sku' })
  sku: string;

  @IsOptional()
  @ApiProperty({ description: 'Product UnitCode' })
  unitCode: string;

  @IsOptional()
  @ApiProperty({ description: 'Product contain' })
  contain: string;

  @IsOptional()
  @ApiProperty({ description: 'Product unit' })
  unit: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product source' })
  source: ProductSource;

  @IsOptional()
  @ApiProperty({ description: 'Product hsCode' })
  hsCode: string;

  @IsOptional()
  @ApiProperty({ description: 'Product tariff BM' })
  bmTariff: number;

  @IsOptional()
  @ApiProperty({ description: 'Product rateCOGS' })
  rateCOGS: number;

  @IsOptional()
  @ApiProperty({ description: 'Product insurance' })
  insurance: number;

  @IsOptional()
  @ApiProperty({ description: 'Product freight' })
  freight: number;

  @IsOptional()
  @ApiProperty({ description: 'Product BM Duty' })
  bmDuty: number;

  @IsOptional()
  @ApiProperty({ description: 'Product ppn' })
  ppn: number;

  @IsOptional()
  @ApiProperty({ description: 'Product pph22' })
  pph22: number;

  @IsOptional()
  @ApiProperty({ description: 'Product repack' })
  repack: number;

  @IsOptional()
  @ApiProperty({ description: 'Product others' })
  others: number;

  @IsOptional()
  @ApiProperty({ description: 'Product subtotal' })
  subTotal: number;

  @IsOptional()
  @ApiProperty({ description: 'Product cogs' })
  cogs: number;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product publishPrice' })
  publishPrice: number;

  @ApiProperty({ description: 'Product description' })
  stock: number;

  @ApiProperty({ description: 'Product purchase price' })
  cost: number;

  @ApiProperty({ description: 'Product price list' })
  price: number;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product category' })
  categoryId: string;

  @ApiProperty({ description: 'Product Tier' })
  tiers: PutProductTierDto[];

  @IsOptional()
  @ApiProperty({ description: 'Product Variants' })
  variants: ProductVariantDto[][];

  @IsOptional()
  @ApiProperty({ description: 'Product Variants' })
  entryDate: string;

  @IsOptional()
  @ApiProperty({ description: 'Product Variants' })
  expDate: string;

  @IsOptional()
  @ApiProperty({ description: 'Product Variants' })
  batchNumber: string;
}

export class GetProductDto extends PagingRequest {
  @ApiProperty({ description: 'Product category' })
  categoryCode?: string;
}

export class AddVariantDto extends BaseDto {
  @IsNotEmpty()
  @ApiProperty({ description: 'Variants' })
  variants: string[];
}

@Exclude()
export class ProductDto extends BaseDto {
  constructor(entity: ProductEntity) {
    super();

    this.id = entity.id;
    this.no = entity.no;
    this.code = entity.code;
    this.name = entity.name;
    this.description = entity.description;
    this.stock = entity.stock;
    this.cost = formatCurrency(entity.cost);
    this.costNumber = entity.cost.toNumber();
    this.price = formatCurrency(entity.price);
    this.priceNumber = entity.price.toNumber();

    this.source = entity.source;
    this.sku = entity.sku;
    this.unitCode = entity.unitCode;
    this.contain = entity.contain;
    this.unit = entity.unit;
    this.hsCode = entity.hsCode;
    this.bmTariff = entity.bmTariff == null ? null : entity.bmTariff.toNumber();
    this.rateCOGS = entity.rateCOGS == null ? null : entity.rateCOGS.toNumber();
    this.insurance = formatCurrency(entity.insurance);
    this.freight = formatCurrency(entity.freight);
    this.bmDuty = formatCurrency(entity.bmDuty);
    this.ppn = formatCurrency(entity.ppn);
    this.pph22 = formatCurrency(entity.pph22);
    this.repack = formatCurrency(entity.repack);
    this.others = formatCurrency(entity.others);
    this.subTotal = formatCurrency(entity.subTotal);
    this.publishPrice = formatCurrency(entity.publishPrice);
    this.cogs = formatCurrency(entity.cogs);
    if (entity.category) {
      this.categoryId = entity.category.id;
      this.category = entity.category;
    }
    const variants = [];
    if (entity.variants) {
      for (let i = 0; i < entity.variants.length; i++) {
        variants.push(new VariantDto(entity.variants[i]));
      }
    }
    const tiers = [];
    if (entity.tiers) {
      for (let i = 0; i < entity.tiers.length; i++) {
        tiers.push(new ProductTierDto(entity.tiers[i]));
      }
    }
    this.variants = variants;
    this.tiers = tiers;
    this.createdAt = dateUtils.toString(entity.createdAt);
    this.updatedAt = dateUtils.toString(entity.updatedAt);
    if (entity.entryDate) this.entryDate = dateUtils.toString(entity.entryDate);
    if (entity.expDate) this.expDate = dateUtils.toString(entity.expDate);
    if (entity.batchNumber) this.batchNumber = entity.batchNumber;
  }

  @Expose() id: string;
  @Expose() no: string;
  @Expose() code: string;
  @Expose() source: string;
  @Expose() name: string;
  @Expose() description: string;
  @Expose() stock: number;
  @Expose() price: string;
  @Expose() priceNumber: number;
  @Expose() cost: string;
  @Expose() costNumber: number;
  @Expose() categoryId: string;
  @Expose() category: ProductCategoryDto;
  @Expose() variants: VariantDto[];
  @Expose() tiers: ProductTierDto[];
  @Expose() createdAt: string;
  @Expose() updatedAt: string;
  @Expose() sku: string;
  @Expose() unitCode: string;
  @Expose() contain: string;
  @Expose() unit: string;
  @Expose() hsCode: string;
  @Expose() bmTariff: number;
  @Expose() rateCOGS: number;
  @Expose() insurance: string;
  @Expose() freight: string;
  @Expose() bmDuty: string;
  @Expose() ppn: string;
  @Expose() pph22: string;
  @Expose() repack: string;
  @Expose() others: string;
  @Expose() subTotal: string;
  @Expose() cogs: string;
  @Expose() publishPrice: string;
  @Expose() entryDate: string;
  @Expose() expDate: string;
  @Expose() batchNumber: string;
}

export const dto2entity = (
  dto: PutProductDto | PostProductDto | ConfirmProductDto,
): ProductEntity => {
  const entity = new ProductEntity();
  entity.code = dto.code;
  entity.no = dto.no;
  entity.name = dto.name;
  entity.stock = dto.stock;
  entity.price = new Decimal(dto.price);
  entity.cost = new Decimal(dto.cost);
  entity.sku = dto.sku;
  entity.unitCode = dto.unitCode;
  entity.contain = dto.contain;
  entity.unit = dto.unit;
  entity.source = dto.source;
  entity.hsCode = dto.hsCode;
  entity.bmTariff = dto.bmTariff == null ? null : new Decimal(dto.bmTariff);
  entity.rateCOGS = dto.rateCOGS == null ? null : new Decimal(dto.rateCOGS);
  entity.insurance = dto.insurance == null ? null : new Decimal(dto.insurance);
  entity.freight = dto.freight == null ? null : new Decimal(dto.freight);
  entity.bmDuty = dto.bmDuty == null ? null : new Decimal(dto.bmDuty);
  entity.ppn = dto.ppn == null ? null : new Decimal(dto.ppn);
  entity.pph22 = dto.pph22 == null ? null : new Decimal(dto.pph22);
  entity.repack = dto.repack == null ? null : new Decimal(dto.repack);
  entity.others = dto.others == null ? null : new Decimal(dto.others);
  entity.subTotal = dto.subTotal == null ? null : new Decimal(dto.subTotal);
  entity.cogs = dto.cogs == null ? null : new Decimal(dto.cogs);
  entity.category = new ProductCategoryEntity();
  entity.category.id = dto.categoryId;
  entity.entryDate = dateUtils.toDate(dto.entryDate, 'DD MMMM YYYY');
  entity.expDate = dateUtils.toDate(dto.expDate, 'DD MMMM YYYY');
  entity.batchNumber = dto.batchNumber;

  const productTiers = [];

  if (dto.tiers) {
    for (let i = 0; i < dto.tiers.length; i++) {
      const tier = new ProductTierEntity();
      tier.name = dto.tiers[i].name;
      tier.moq = dto.tiers[i].moq;
      tier.discRate = new Decimal(dto.tiers[i].discRate);
      tier.price = new Decimal(dto.tiers[i].price);
      tier.type = dto.tiers[i].type;
      productTiers.push(tier);
    }
  }
  entity.tiers = productTiers;

  return entity;
};
