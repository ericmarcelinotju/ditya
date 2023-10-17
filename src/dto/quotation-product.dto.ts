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
  @ApiProperty({ description: 'Quotation product price' })
  price: number;

  @IsNotEmpty()
  @ApiProperty({ description: 'Quotation product quantity' })
  quantity: number;
}

export class PutQuotationProductDto extends BaseDto {
  @IsNotEmpty()
  @ApiProperty({ description: 'Quotation product' })
  productId: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Quotation product price' })
  price: number;

  @IsNotEmpty()
  @ApiProperty({ description: 'Quotation product quantity' })
  quantity: number;
}

@Exclude()
export class QuotationProductDto extends BaseDto {
  constructor(entity: QuotationProductEntity) {
    super();

    this.id = entity.id;
    this.price = formatCurrency(entity.price);
    this.priceNumber = entity.price.toNumber();
    this.quantity = entity.quantity;

    if (entity.product) {
      this.productId = entity.product.id;
      this.productName = entity.product.name;
    }
  }

  @Expose() id: string;
  @Expose() price: string;
  @Expose() priceNumber: number;
  @Expose() quantity: number;
  @Expose() productId: string;
  @Expose() productName: string;
}
