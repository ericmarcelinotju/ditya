import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import {
  GetProjectTaskDto,
  PostProjectTaskDto,
  ProjectAttendeeDto,
  ProjectTaskDto,
  PutProjectTaskDto,
  dto2entity,
} from 'src/dto/project-task.dto';
import { ProjectTaskEntity } from 'src/model/project-task.entity';
import { toString } from 'src/utils/date';
import { PagingResponse, getConditionsFromPagingRequest } from 'src/utils/dto';
import { Between, Repository } from 'typeorm';

@Injectable()
export class ProjectTaskService {
  constructor(
    @InjectRepository(ProjectTaskEntity)
    private projectTaskRepository: Repository<ProjectTaskEntity>,
  ) {}

  async findOneById(id: string): Promise<ProjectTaskDto> {
    const entity = await this.projectTaskRepository.findOne({
      where: { id },
      relations: ['project'],
    });
    return new ProjectTaskDto(entity);
  }

  async remove(id: string): Promise<void> {
    await this.projectTaskRepository.softDelete(id);
  }

  async create(dto: PostProjectTaskDto): Promise<ProjectTaskDto> {
    const entity = await dto2entity(dto);

    const res = await this.projectTaskRepository.save(entity);
    return this.findOneById(res.id);
  }

  async read(dto: GetProjectTaskDto): Promise<PagingResponse<ProjectTaskDto>> {
    const { where, orderField, orderSort, offset, limit, page } =
      getConditionsFromPagingRequest(dto);

    if (dto.userId) {
      where.project = { user: { id: dto.userId } };
    }

    if (dto.happendInDays != null) {
      const now = new Date();
      const daysLater = new Date();
      daysLater.setDate(daysLater.getDate() + dto.happendInDays);

      const dateString = toString(now, 'YYYY-MM-DDThh:mm:ss');
      const dateLaterString = toString(daysLater, 'YYYY-MM-DDThh:mm:ss');

      where.date = Between(dateString, dateLaterString);
    }

    if (dto.divisionId) {
      where.project = { user: { division: { id: dto.divisionId } } };
    }

    const list = await this.projectTaskRepository.find({
      where: where,
      withDeleted: dto.isShowDeleted,
      order: { [orderField]: orderSort },
      skip: offset,
      take: limit,
      relations: ['project'],
    });

    const entities: ProjectTaskDto[] = [];
    for (let i = 0; i < list.length; i++) {
      const entity = list[i];
      entities.push(new ProjectTaskDto(entity));
    }

    const totalItem = await this.projectTaskRepository.count({ where });
    const totalPage = Math.ceil(totalItem / limit);
    const out = {
      data: entities,
      totalItem: totalItem,
      totalPage: totalPage,
      currentPage: page,
    };

    return out;
  }

  async update(id: string, dto: PutProjectTaskDto): Promise<ProjectTaskDto> {
    const entity = await dto2entity(dto);

    await this.projectTaskRepository.update(id, entity);
    return await this.findOneById(id);
  }

  async getAttendees(): Promise<ProjectAttendeeDto> {
    const queryBuilder = await this.projectTaskRepository
      .createQueryBuilder('project_task')
      .select('project_task.attendees')
      .distinctOn(['project_task.attendees']);

    const list = await queryBuilder.getMany();
    const listAttendees = [];
    for (let i = 0; i < list.length; i++) {
      const attendees = list[i].attendees;
      for (let j = 0; j < attendees.length; j++) {
        if (!listAttendees.includes(attendees[j])) {
          listAttendees.push(attendees[j]);
        }
      }
    }

    const projectAttendeeDto = new ProjectAttendeeDto();
    projectAttendeeDto.attendees = listAttendees;

    return projectAttendeeDto;
  }
}
