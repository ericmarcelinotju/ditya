import { ApiProperty } from '@nestjs/swagger';
import { Exclude, Expose } from 'class-transformer';
import { IsNotEmpty } from 'class-validator';
import { QuotationProductEntity } from 'src/model/quotation-product.entity';
import { BaseDto } from 'src/utils/dto';
import { formatCurrency } from 'src/utils/string';

export class PostQuotationProductDto extends BaseDto {
  @IsNotEmpty()
  @ApiProperty({ description: 'Quotation product' })
  productId: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Quotation tier' })
  tierId: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Quotation product quantity' })
  quantity: number;

  @IsNotEmpty()
  @ApiProperty({ description: 'Quotation product price' })
  price: number;
}

export class PutQuotationProductDto extends BaseDto {
  @IsNotEmpty()
  @ApiProperty({ description: 'Quotation product' })
  productId: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Quotation tier' })
  tierId: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Quotation product quantity' })
  quantity: number;

  @IsNotEmpty()
  @ApiProperty({ description: 'Quotation product price' })
  price: number;
}

@Exclude()
export class QuotationProductDto extends BaseDto {
  constructor(entity: QuotationProductEntity) {
    super();

    this.id = entity.id;
    this.quantity = entity.quantity;
    this.priceDisplay = formatCurrency(entity.price);
    this.price = entity.price.toNumber();

    if (entity.product) {
      this.productId = entity.product.id;
      this.productName = entity.product.name;
    }

    if (entity.tier) {
      this.tierId = entity.tier.id;
      this.tierName = entity.tier.name;
    }
  }

  @Expose() id: string;
  @Expose() price: number;
  @Expose() priceDisplay: string;
  @Expose() quantity: number;
  @Expose() productId: string;
  @Expose() productName: string;
  @Expose() tierId: string;
  @Expose() tierName: string;
}
