import { ApiProperty } from '@nestjs/swagger';
import { Exclude, Expose } from 'class-transformer';
import { IsNotEmpty } from 'class-validator';
import { ProductTierEntity } from 'src/model/product-tier.entity';
import { BaseDto } from 'src/utils/dto';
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

@Exclude()
export class ProductTierDto extends BaseDto {
  constructor(entity: ProductTierEntity) {
    super();

    this.id = entity.id;
    this.name = entity.name;
    this.type = entity.type;
<<<<<<< HEAD
    this.price = entity.price.toNumber();
    this.moq = entity.moq;
    this.discRate = entity.discRate;
=======
    this.moq = entity.moq;
    this.discRate = entity.discRate;
    this.price = formatCurrency(entity.price);
>>>>>>> 44d680f2ae9e762144dbc4a17154dfed65899b5e
  }

  @Expose() id: string;
  @Expose() name: string;
  @Expose() type: string;
  @Expose() moq: number;
  @Expose() discRate: number;
  @Expose() price: string;
}
