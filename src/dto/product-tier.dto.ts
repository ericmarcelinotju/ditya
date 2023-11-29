import { ApiProperty } from '@nestjs/swagger';
import { Exclude, Expose } from 'class-transformer';
import { IsNotEmpty } from 'class-validator';
import Decimal from 'decimal.js';
import { ProductTierEntity } from 'src/model/product-tier.entity';
import { BaseDto, PagingRequest } from 'src/utils/dto';
import { formatCurrency } from 'src/utils/string';

export class PostProductTierDto extends BaseDto {
  @IsNotEmpty()
  @ApiProperty({ description: 'Product code' })
  name: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product type' })
  type: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product code' })
  moq: number;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product code' })
  discRate: number;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product code' })
  price: number;
}

export class PutProductTierDto extends BaseDto {
  @IsNotEmpty()
  @ApiProperty({ description: 'Product code' })
  name: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product type' })
  type: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product code' })
  moq: number;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product code' })
  discRate: number;

  @IsNotEmpty()
  @ApiProperty({ description: 'Product code' })
  price: number;
}

export class GetProductTierDto extends PagingRequest {
  @ApiProperty({ description: 'Product id' })
  productId?: string;
}

@Exclude()
export class ProductTierDto extends BaseDto {
  constructor(entity: ProductTierEntity) {
    super();

    this.id = entity.id;
    this.name = entity.name;
    this.type = entity.type;
    this.moq = entity.moq;
    this.discRateDisplay = `${entity.discRate}%`;
    this.discRate = entity.discRate.toNumber();
    this.priceDisplay = formatCurrency(entity.price);
    this.price = entity.price.toNumber();

    if (entity.product) {
      this.productId = entity.product.id;
      this.productName = entity.product.name;
    }
  }

  @Expose() id: string;
  @Expose() name: string;
  @Expose() type: string;
  @Expose() moq: number;
  @Expose() discRateDisplay: string;
  @Expose() discRate: number;
  @Expose() priceDisplay: string;
  @Expose() price: number;
  @Expose() productId: string;
  @Expose() productName: string;
}
