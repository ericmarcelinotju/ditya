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
import { VariantDto } from './variant.dto';
import {
  PostProductTierDto,
  ProductTierDto,
  PutProductTierDto,
} from './product-tier.dto';
import { ProductTierEntity } from 'src/model/product-tier.entity';

export class PostProductDto extends BaseDto {
  @IsNotEmpty()
  @ApiProperty({ description: 'Product no' })
  no: number;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product code' })
  code: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product name' })
  name: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product sku' })
  sku: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product UnitCode' })
  unitCode: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product contain' })
  contain: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product unit' })
  unit: string;

  @IsOptional()
  @ApiProperty({ description: 'Product hsCode' })
  hsCode: string;

  @IsOptional()
  @ApiProperty({ description: 'Product tariffBM' })
  tariffBM: number;

  @IsOptional()
  @ApiProperty({ description: 'Product rateCOGS' })
  rateCOGS: number;

  @IsOptional()
  @ApiProperty({ description: 'Product insurance' })
  insurance: Decimal;

  @IsOptional()
  @ApiProperty({ description: 'Product freight' })
  freight: Decimal;

  @IsOptional()
  @ApiProperty({ description: 'Product BMDuty' })
  BMDuty: Decimal;

  @IsOptional()
  @ApiProperty({ description: 'Product ppn' })
  ppn: Decimal;

  @IsOptional()
  @ApiProperty({ description: 'Product pph22' })
  pph22: Decimal;

  @IsOptional()
  @ApiProperty({ description: 'Product repack' })
  repack: Decimal;

  @IsOptional()
  @ApiProperty({ description: 'Product others' })
  others: Decimal;

  @IsOptional()
  @ApiProperty({ description: 'Product subtotal' })
  subtotal: Decimal;

  @IsOptional()
  @ApiProperty({ description: 'Product cogs' })
  cogs: Decimal;

  @IsOptional()
  @ApiProperty({ description: 'Product cogs' })
  sellPrice: Decimal;

  @IsOptional()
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
}

export class PutProductDto extends BaseDto {
  @IsNotEmpty()
  @ApiProperty({ description: 'Product no' })
  no: number;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product code' })
  code: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product name' })
  name: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product sku' })
  sku: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product UnitCode' })
  unitCode: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product contain' })
  contain: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product unit' })
  unit: string;

  @IsOptional()
  @ApiProperty({ description: 'Product hsCode' })
  hsCode: string;

  @IsOptional()
  @ApiProperty({ description: 'Product tariffBM' })
  tariffBM: number;

  @IsOptional()
  @ApiProperty({ description: 'Product rateCOGS' })
  rateCOGS: number;

  @IsOptional()
  @ApiProperty({ description: 'Product insurance' })
  insurance: Decimal;

  @IsOptional()
  @ApiProperty({ description: 'Product freight' })
  freight: Decimal;

  @IsOptional()
  @ApiProperty({ description: 'Product BMDuty' })
  BMDuty: Decimal;

  @IsOptional()
  @ApiProperty({ description: 'Product ppn' })
  ppn: Decimal;

  @IsOptional()
  @ApiProperty({ description: 'Product pph22' })
  pph22: Decimal;

  @IsOptional()
  @ApiProperty({ description: 'Product repack' })
  repack: Decimal;

  @IsOptional()
  @ApiProperty({ description: 'Product others' })
  others: Decimal;

  @IsOptional()
  @ApiProperty({ description: 'Product subtotal' })
  subtotal: Decimal;

  @IsOptional()
  @ApiProperty({ description: 'Product cogs' })
  cogs: Decimal;

  @IsOptional()
  @ApiProperty({ description: 'Product cogs' })
  sellPrice: Decimal;

  @IsOptional()
  @ApiProperty({ description: 'Product publishPrice' })
  publishPrice: Decimal;

  @IsOptional()
  @ApiProperty({ description: 'Product description' })
  stock: number;

  @IsOptional()
  @ApiProperty({ description: 'Product purchase price' })
  cost: Decimal;

  @IsOptional()
  @ApiProperty({ description: 'Product price list' })
  price: Decimal;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product category' })
  categoryId: string;

  @ApiProperty({ description: 'Product Tier' })
  tiers: PutProductTierDto[];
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

    this.sku = entity.sku;
    this.unitCode = entity.unitCode;
    this.contain = entity.contain;
    this.unit = entity.unit;
    this.hsCode = entity.hsCode;
    this.tariffBM = entity.tariffBM;
    this.rateCOGS = entity.rateCOGS;
    this.insurance = formatCurrency(entity.insurance);
    this.insuranceNumber = entity.insurance.toNumber();
    this.freight = formatCurrency(entity.freight);
    this.freightNumber = entity.freight.toNumber();
    this.BMDuty = formatCurrency(entity.BMDuty);
    this.BMDutyNumber = entity.BMDuty.toNumber();
    this.ppn = formatCurrency(entity.ppn);
    this.ppnNumber = entity.ppn.toNumber();
    this.pph22 = formatCurrency(entity.pph22);
    this.pph22Number = entity.pph22.toNumber();
    this.repack = formatCurrency(entity.repack);
    this.repackNumber = entity.repack.toNumber();
    this.others = formatCurrency(entity.others);
    this.othersNumber = entity.others.toNumber();
    this.subtotal = formatCurrency(entity.subtotal);
    this.subtotalNumber = entity.subtotal.toNumber();
    this.cogs = formatCurrency(entity.cogs);
    this.cogsNumber = entity.cogs.toNumber();
    this.sellPrice = formatCurrency(entity.sellPrice);
    this.sellPriceNumber = entity.sellPrice.toNumber();
    this.publishPrice = formatCurrency(entity.publishPrice);
    this.publishPriceNumber = entity.publishPrice.toNumber();
    if (entity.category) {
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
        console.log(entity.tiers[i]);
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
  @Expose() insuranceNumber: number;
  @Expose() freight: string;
  @Expose() freightNumber: number;
  @Expose() BMDuty: string;
  @Expose() BMDutyNumber: number;
  @Expose() ppn: string;
  @Expose() ppnNumber: number;
  @Expose() pph22: string;
  @Expose() pph22Number: number;
  @Expose() repack: string;
  @Expose() repackNumber: number;
  @Expose() others: string;
  @Expose() othersNumber: number;
  @Expose() subtotal: string;
  @Expose() subtotalNumber: number;
  @Expose() cogs: string;
  @Expose() cogsNumber: number;
  @Expose() sellPrice: string;
  @Expose() sellPriceNumber: number;
  @Expose() publishPrice: string;
  @Expose() publishPriceNumber: number;
}

export const dto2entity = (
  dto: PutProductDto | PostProductDto,
): ProductEntity => {
  const entity = new ProductEntity();
  entity.no = dto.no;
  entity.code = dto.code;
  entity.name = dto.name;
  entity.stock = dto.stock;
  entity.price = dto.price;
  entity.cost = dto.cost;
  entity.sku = dto.sku;
  entity.unitCode = dto.unitCode;
  entity.contain = dto.contain;
  entity.unit = dto.unit;
  if (dto.hsCode) entity.hsCode = dto.hsCode;
  if (dto.tariffBM) entity.tariffBM = dto.tariffBM;
  if (dto.rateCOGS) entity.rateCOGS = dto.rateCOGS;
  if (dto.insurance) entity.insurance = dto.insurance;
  if (dto.freight) entity.freight = dto.freight;
  if (dto.BMDuty) entity.BMDuty = dto.BMDuty;
  if (dto.ppn) entity.ppn = dto.ppn;
  if (dto.pph22) entity.pph22 = dto.pph22;
  if (dto.repack) entity.repack = dto.repack;
  if (dto.others) entity.others = dto.others;
  if (dto.subtotal) entity.subtotal = dto.subtotal;
  if (dto.cogs) entity.cogs = dto.cogs;
  if (dto.sellPrice) entity.sellPrice = dto.sellPrice;
  if (dto.publishPrice) entity.publishPrice = dto.publishPrice;
  if (dto.categoryId) {
    entity.category = new ProductCategoryEntity();
    entity.category.id = dto.categoryId;
  }

  const productTiers = [];

  if (dto.tiers) {
    for (let i = 0; i < dto.tiers.length; i++) {
      const tier = new ProductTierEntity();
      tier.name = dto.tiers[i].name;
      tier.moq = dto.tiers[i].moq;
      tier.discRate = dto.tiers[i].discRate;
      tier.price = dto.tiers[i].price;
      productTiers.push(tier);
    }
  }
  entity.tiers = productTiers;

  return entity;
};
