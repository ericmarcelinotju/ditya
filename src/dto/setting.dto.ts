import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty } from 'class-validator';
import { Exclude, Expose } from 'class-transformer';
import { BaseDto } from 'src/utils/dto';
import { SettingEntity } from 'src/model/setting.entity';

export class SaveSettingDto extends BaseDto {
  @IsNotEmpty()
  @ApiProperty({ description: 'Setting key' })
  key: string;

  @IsNotEmpty()
  @ApiProperty({ description: 'Setting value' })
  value: string;
}

@Exclude()
export class SettingDto extends BaseDto {
  constructor(entity: SettingEntity) {
    super();

    this.key = entity.key;
    this.value = entity.value;
  }

  @Expose() key: string;
  @Expose() value: string;
}

export const dto2entity = (dto: SaveSettingDto): SettingEntity => {
  const entity = new SettingEntity();
  entity.key = dto.key;
  entity.value = dto.value;

  return entity;
};
