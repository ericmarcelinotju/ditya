import { Exclude, Expose } from 'class-transformer';
import { BaseDto } from 'src/utils/dto';
import * as dateUtils from 'src/utils/date';
import { ClientAddressEntity } from 'src/model/client-address.entity';

@Exclude()
export class ClientAddressDto extends BaseDto {
  constructor(entity: ClientAddressEntity) {
    super();

    this.id = entity.id;
    this.name = entity.name;
    this.address = entity.address;
    this.province = entity.province;
    this.city = entity.city;
    this.district = entity.district;
    this.sub_district = entity.sub_district;
    this.postal_code = entity.postal_code;
    this.coordinates = entity.coordinates;
    this.createdAt = dateUtils.toString(entity.createdAt);
    this.updatedAt = dateUtils.toString(entity.updatedAt);
  }

  @Expose() id: string;
  @Expose() name: string;
  @Expose() address: string;
  @Expose() province: string;
  @Expose() city: string;
  @Expose() district: string;
  @Expose() sub_district: string;
  @Expose() postal_code: string;
  @Expose() coordinates: number[];
  @Expose() createdAt: string;
  @Expose() updatedAt: string;
}
