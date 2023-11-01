import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty } from 'class-validator';
import { Exclude, Expose } from 'class-transformer';
import { BaseDto, PagingRequest } from 'src/utils/dto';
import { NotificationEntity } from 'src/model/notification.entity';
import { UserDto } from './user.dto';
import { DivisionDto } from './division.dto';

export class GetNotificationDto extends PagingRequest {
  @IsNotEmpty()
  @ApiProperty({ description: 'Notification Date' })
  date: string;
}

@Exclude()
export class NotificationDto extends BaseDto {
  constructor(entity: NotificationEntity) {
    super();

    this.id = entity.id;
    this.type = entity.type;
    if (entity.user) this.user = new UserDto(entity.user);
    if (entity.division) this.division = new DivisionDto(entity.division);
    this.link = entity.link ?? '';
    this.message = entity.message ?? '';
    this.title = entity.title ?? '';
    this.note = entity.note ?? '';
    this.read = entity.read;
    this.createdAt = entity.createdAt;
    this.updatedAt = entity.updatedAt;
  }

  @Expose() id: string;
  @Expose() type: string;
  @Expose() user: UserDto;
  @Expose() division: DivisionDto;
  @Expose() link: string;
  @Expose() message: string;
  @Expose() title: string;
  @Expose() note: string;
  @Expose() read: boolean;
  @Expose() createdAt: Date;
  @Expose() updatedAt: Date;
}
