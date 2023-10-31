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

export class PostProductDto extends BaseDto {
  @IsOptional()
  @ApiProperty({ description: 'Product no' })
  no: number;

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
  @ApiProperty({ description: 'Product hsCode' })
  hsCode: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product tariffBM' })
  tariffBM: number;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product rateCOGS' })
  rateCOGS: number;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product insurance' })
  insurance: Decimal;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product freight' })
  freight: Decimal;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product BMDuty' })
  BMDuty: Decimal;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product ppn' })
  ppn: Decimal;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product pph22' })
  pph22: Decimal;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product repack' })
  repack: Decimal;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product others' })
  others: Decimal;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product subtotal' })
  subtotal: Decimal;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product cogs' })
  cogs: Decimal;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product publishPrice' })
  publishPrice: Decimal;

  @ApiProperty({ description: 'Product stock' })
  stock: number;

  @ApiProperty({ description: 'Product purchase price' })
  cost: Decimal;

  @ApiProperty({ description: 'Product price list' })
  price: Decimal;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product category' })
  categoryId: string;

  @ApiProperty({ description: 'Product Tier' })
  tiers: PostProductTierDto[];

  @IsOptional()
  @ApiProperty({ description: 'Product Variants' })
  variants: ProductVariantDto[][];
}

export class PutProductDto extends BaseDto {
  @IsOptional()
  @ApiProperty({ description: 'Product no' })
  no: number;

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
  @ApiProperty({ description: 'Product hsCode' })
  hsCode: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product tariffBM' })
  tariffBM: number;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product rateCOGS' })
  rateCOGS: number;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product insurance' })
  insurance: Decimal;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product freight' })
  freight: Decimal;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product BMDuty' })
  BMDuty: Decimal;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product ppn' })
  ppn: Decimal;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product pph22' })
  pph22: Decimal;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product repack' })
  repack: Decimal;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product others' })
  others: Decimal;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product subtotal' })
  subtotal: Decimal;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product cogs' })
  cogs: Decimal;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product publishPrice' })
  publishPrice: number;

  @ApiProperty({ description: 'Product description' })
  stock: number;

  @ApiProperty({ description: 'Product purchase price' })
  cost: Decimal;

  @ApiProperty({ description: 'Product price list' })
  price: Decimal;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product category' })
  categoryId: string;

  @ApiProperty({ description: 'Product Tier' })
  tiers: PutProductTierDto[];

  @IsOptional()
  @ApiProperty({ description: 'Product Variants' })
  variants: ProductVariantDto[][];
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
    this.tariffBM = entity.tariffBM;
    this.rateCOGS = entity.rateCOGS;
    this.insurance = formatCurrency(entity.insurance);
    this.freight = formatCurrency(entity.freight);
    this.BMDuty = formatCurrency(entity.BMDuty);
    this.ppn = formatCurrency(entity.ppn);
    this.pph22 = formatCurrency(entity.pph22);
    this.repack = formatCurrency(entity.repack);
    this.others = formatCurrency(entity.others);
    this.subtotal = formatCurrency(entity.subtotal);
    this.cogs = formatCurrency(entity.cogs);
    if (entity.category) {
      this.category = entity.category;
    }
    const variants = [];
    if (entity.variants) {
      for (let i = 0; i < entity.variants.length; i++) {
        variants.push(new VariantDto(entity.variants[i]));
      }
    }
    console.log(entity.tiers);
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
  }

  @Expose() id: string;
  @Expose() code: string;
  @Expose() source: string;
  @Expose() name: string;
  @Expose() description: string;
  @Expose() stock: number;
  @Expose() price: string;
  @Expose() priceNumber: number;
  @Expose() cost: string;
  @Expose() costNumber: number;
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
  @Expose() tariffBM: number;
  @Expose() rateCOGS: number;
  @Expose() insurance: string;
  @Expose() freight: string;
  @Expose() BMDuty: string;
  @Expose() ppn: string;
  @Expose() pph22: string;
  @Expose() repack: string;
  @Expose() others: string;
  @Expose() subtotal: string;
  @Expose() cogs: string;
}

export const dto2entity = (
  dto: PutProductDto | PostProductDto,
): ProductEntity => {
  const entity = new ProductEntity();
  entity.no = dto.no;
  entity.name = dto.name;
  entity.stock = dto.stock;
  entity.price = dto.price;
  entity.cost = dto.cost;
  entity.sku = dto.sku;
  entity.unitCode = dto.unitCode;
  entity.contain = dto.contain;
  entity.unit = dto.unit;
  entity.hsCode = dto.hsCode;
  entity.tariffBM = dto.tariffBM;
  entity.rateCOGS = dto.rateCOGS;
  entity.insurance = dto.insurance;
  entity.freight = dto.freight;
  entity.BMDuty = dto.BMDuty;
  entity.ppn = dto.ppn;
  entity.pph22 = dto.pph22;
  entity.repack = dto.repack;
  entity.others = dto.others;
  entity.subtotal = dto.subtotal;
  entity.cogs = dto.cogs;
  entity.category = new ProductCategoryEntity();
  entity.category.id = dto.categoryId;

  const productTiers = [];

  if (dto.tiers) {
    for (let i = 0; i < dto.tiers.length; i++) {
      const tier = new ProductTierEntity();
      tier.name = dto.tiers[i].name;
      tier.moq = dto.tiers[i].moq;
      tier.discRate = dto.tiers[i].discRate;
      tier.price = dto.tiers[i].price;
      tier.type = dto.tiers[i].type;
      productTiers.push(tier);
    }
  }
  entity.tiers = productTiers;

  return entity;
};
