import { Exclude, Expose } from 'class-transformer';
import { BaseDto } from 'src/utils/dto';
import * as dateUtils from 'src/utils/date';
import { ClientContactEntity } from 'src/model/client-contact.entity';

@Exclude()
export class ClientContactDto extends BaseDto {
  constructor(entity: ClientContactEntity) {
    super();

    this.id = entity.id;
    this.name = entity.name;
    this.division = entity.division;
    this.phone_number = entity.phone_number;
    this.email = entity.email;
    this.createdAt = dateUtils.toString(entity.createdAt);
    this.updatedAt = dateUtils.toString(entity.updatedAt);
  }

  @Expose() id: string;
  @Expose() name: string;
  @Expose() division: string;
  @Expose() phone_number: string;
  @Expose() email: string;
  @Expose() createdAt: string;
  @Expose() updatedAt: string;
}
