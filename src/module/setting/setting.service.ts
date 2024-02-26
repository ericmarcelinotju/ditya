import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SettingEntity } from 'src/model/setting.entity';
import { dto2entity, SaveSettingDto, SettingDto } from 'src/dto/setting.dto';

@Injectable()
export class SettingService {
  constructor(
    @InjectRepository(SettingEntity)
    private settingRepository: Repository<SettingEntity>,
  ) {}

  async findOneByKey(key: string): Promise<SettingDto> {
    const entity = await this.settingRepository.findOneOrFail({
      where: { key },
    });
    return new SettingDto(entity);
  }

  async read(): Promise<SettingDto[]> {
    const list = await this.settingRepository.find();

    const entities: SettingDto[] = [];
    for (let i = 0; i < list.length; i++) {
      const entity = list[i];
      entities.push(new SettingDto(entity));
    }

    return entities;
  }

  async save(dto: SaveSettingDto[]): Promise<void> {
    this.settingRepository.manager.transaction(async (tx) => {
      for (let i = 0; i < dto.length; i++) {
        await tx.save(dto2entity(dto[i]));
      }
    });

    return;
  }
}
