import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { getConditionsFromPagingRequest, PagingResponse } from 'src/utils/dto';
import { NotificationEntity } from 'src/model/notification.entity';
import { GetNotificationDto, NotificationDto } from 'src/dto/notification.dto';

@Injectable()
export class NotificationService {
  constructor(
    @InjectRepository(NotificationEntity)
    private notificationRepository: Repository<NotificationEntity>,
  ) {}

  async findOneById(id: string): Promise<NotificationDto> {
    const entity = await this.notificationRepository.findOneOrFail({
      where: { id },
    });
    return new NotificationDto(entity);
  }

  async remove(id: string): Promise<void> {
    await this.notificationRepository.softDelete(id);
  }

  async create(entity: NotificationEntity): Promise<NotificationDto> {
    await this.notificationRepository.save(entity);
    return new NotificationDto(entity);
  }

  async read(
    dto: GetNotificationDto,
  ): Promise<PagingResponse<NotificationDto>> {
    const { where, orderField, orderSort, offset, limit, page } =
      getConditionsFromPagingRequest(dto);

    const list = await this.notificationRepository.find({
      where: where,
      withDeleted: dto.isShowDeleted,
      order: { [orderField]: orderSort },
      skip: offset,
      take: limit,
    });

    const entities: NotificationDto[] = [];
    for (let i = 0; i < list.length; i++) {
      const entity = list[i];
      entities.push(new NotificationDto(entity));
    }

    const totalItem = await this.notificationRepository.count({ where });
    const totalPage = Math.ceil(totalItem / limit);
    const out = {
      data: entities,
      total_item: totalItem,
      total_page: totalPage,
      current_page: page,
    };

    return out;
  }
}
