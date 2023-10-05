import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import {
  GetProjectMeetingDto,
  PostProjectMeetingDto,
  ProjectMeetingDto,
  PutProjectMeetingDto,
  dto2entity,
} from 'src/dto/project-meeting.dto';
import { ProjectMeetingEntity } from 'src/model/project-meeting.entity';
import { PagingResponse, getConditionsFromPagingRequest } from 'src/utils/dto';
import { Repository } from 'typeorm';

@Injectable()
export class ProjectMeetingService {
  constructor(
    @InjectRepository(ProjectMeetingEntity)
    private projectMeetingRepository: Repository<ProjectMeetingEntity>,
  ) {}

  async findOneById(id: string): Promise<ProjectMeetingDto> {
    const entity = await this.projectMeetingRepository.findOneBy({ id });
    return new ProjectMeetingDto(entity);
  }

  async remove(id: string): Promise<void> {
    await this.projectMeetingRepository.softDelete(id);
  }

  async create(dto: PostProjectMeetingDto): Promise<ProjectMeetingDto> {
    const entity = await dto2entity(dto);

    await this.projectMeetingRepository.save(entity);
    return new ProjectMeetingDto(entity);
  }

  async read(
    dto: GetProjectMeetingDto,
  ): Promise<PagingResponse<ProjectMeetingDto>> {
    const { where, orderField, orderSort, offset, limit, page } =
      getConditionsFromPagingRequest(dto);

    const list = await this.projectMeetingRepository.find({
      where: where,
      withDeleted: dto.isShowDeleted,
      order: { [orderField]: orderSort },
      skip: offset,
      take: limit,
    });

    const entities: ProjectMeetingDto[] = [];
    for (let i = 0; i < list.length; i++) {
      const entity = list[i];
      entities.push(new ProjectMeetingDto(entity));
    }

    const totalItem = await this.projectMeetingRepository.count({ where });
    const totalPage = Math.ceil(totalItem / limit);
    const out = {
      data: entities,
      total_item: totalItem,
      total_page: totalPage,
      current_page: page,
    };

    return out;
  }

  async update(
    id: string,
    dto: PutProjectMeetingDto,
  ): Promise<ProjectMeetingDto> {
    const entity = await dto2entity(dto);

    await this.projectMeetingRepository.update(id, entity);
    return await this.findOneById(id);
  }
}
