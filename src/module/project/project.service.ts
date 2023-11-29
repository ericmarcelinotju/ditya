import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import {
  Between,
  Equal,
  In,
  LessThanOrEqual,
  Like,
  MoreThan,
  MoreThanOrEqual,
  Not,
  Repository,
} from 'typeorm';
import { getConditionsFromPagingRequest, PagingResponse } from 'src/utils/dto';
import { ProjectEntity } from 'src/model/project.entity';
import { ProjectUpdateEntity } from 'src/model/project-update.entity';
import {
  CloseProjectDto,
  dto2entity,
  GetProjectDto,
  PostProjectDto,
  ProjectDto,
  PutProjectDto,
} from 'src/dto/project.dto';
import { ProjectStatus } from 'src/constant/enum';
import { UserDto } from 'src/dto/user.dto';
import { toString } from 'src/utils/date';

@Injectable()
export class ProjectService {
  constructor(
    @InjectRepository(ProjectEntity)
    private projectRepository: Repository<ProjectEntity>,
    @InjectRepository(ProjectUpdateEntity)
    private projectUpdateRepository: Repository<ProjectUpdateEntity>,
  ) {}

  async findOneById(id: string): Promise<ProjectDto> {
    const entity = await this.projectRepository.findOneOrFail({
      where: { id },
      relations: [
        'client',
        'client.contracts',
        'user',
        'costs',
        'updates',
        'updates.user',
        'tasks',
        'quotations',
        'costs',
      ],
      order: {
        tasks: { createdAt: 'ASC' },
        updates: { createdAt: 'ASC' },
      },
    });
    return new ProjectDto(entity);
  }

  async remove(id: string): Promise<void> {
    await this.projectRepository.softDelete(id);
  }

  async create(dto: PostProjectDto): Promise<ProjectDto> {
    const entity = dto2entity(dto);

    const today = new Date();
    const expiredAt = new Date();
    const code = (today.getFullYear() % 100) + '' + (today.getMonth() + 1);

    const list = await this.projectRepository.findOne({
      where: {
        code: Like(code + '%'),
      },
      order: {
        createdAt: 'DESC',
      },
    });
    let number = 1;
    if (list != null) {
      if (!Number.isNaN(list.code)) {
        number = +list.code % 1000;
        number++;
      }
    }
    const padedNumber = number.toString().padStart(4, '0');
    entity.code = code + padedNumber;

    expiredAt.setDate(today.getDate() + 14);
    entity.expiredAt = expiredAt;

    await this.projectRepository.save(entity);
    return new ProjectDto(entity);
  }

  async read(dto: GetProjectDto): Promise<PagingResponse<ProjectDto>> {
    const { where, orderField, orderSort, offset, limit, page } =
      getConditionsFromPagingRequest(dto);

    if (dto.clientId) {
      where.client = { id: dto.clientId };
    }

    if (dto.userId) {
      where.user = { id: dto.userId };
    }
    if (dto.isExpired != null) {
      const now = new Date();
      const dateString =
        now.getUTCFullYear() +
        '-' +
        ('0' + (now.getUTCMonth() + 1)).slice(-2) +
        '-' +
        ('0' + now.getUTCDate()).slice(-2) +
        ' ' +
        ('0' + now.getUTCHours()).slice(-2) +
        ':' +
        ('0' + now.getUTCMinutes()).slice(-2) +
        ':' +
        ('0' + now.getUTCSeconds()).slice(-2);

      if (dto.isExpired) {
        where.expiredAt = LessThanOrEqual(dateString);
      } else {
        where.expiredAt = MoreThanOrEqual(dateString);
      }
    }

    if (dto.expiredInDays != null) {
      const now = new Date();
      const daysLater = new Date();
      daysLater.setDate(daysLater.getDate() + 3);

      const dateString = toString(now, 'YYYY-MM-DDThh:mm:ss');
      const dateLaterString = toString(daysLater, 'YYYY-MM-DDThh:mm:ss');

      where.expiredAt = Between(dateString, dateLaterString);
    }

    if (dto.isClosed != null) {
      if (dto.isClosed) {
        where.status = In([ProjectStatus.WIN, ProjectStatus.LOSE]);
      } else {
        where.status = Not(In([ProjectStatus.WIN, ProjectStatus.LOSE]));
      }
    }

    const list = await this.projectRepository.find({
      where: where,
      withDeleted: dto.isShowDeleted,
      relations: ['client', 'client.contracts', 'user', 'tasks', 'quotations'],
      order: {
        [orderField]: orderSort,
        priority: 'DESC',
        tasks: { createdAt: 'ASC' },
      },
      skip: offset,
      take: limit,
    });

    const entities: ProjectDto[] = [];
    for (let i = 0; i < list.length; i++) {
      const entity = list[i];
      entities.push(new ProjectDto(entity));
    }

    const totalItem = await this.projectRepository.count({ where });
    const totalPage = Math.ceil(totalItem / limit);
    const out = {
      data: entities,
      totalItem: totalItem,
      totalPage: totalPage,
      currentPage: page,
    };

    return out;
  }

  async update(
    id: string,
    dto: PutProjectDto,
    user: UserDto,
  ): Promise<ProjectDto> {
    const entity = dto2entity(dto);

    const oldEntity = await this.findOneById(id);

    // Status is updated. Save
    if (oldEntity.status !== entity.status) {
      this.projectUpdateRepository.insert({
        status: entity.status,
        date: new Date(),
        project: { id: id },
        user: { id: user.id },
      });
    }

    await this.projectRepository.update(id, entity);
    return await this.findOneById(id);
  }

  async closeProject(id: string, dto: CloseProjectDto): Promise<ProjectDto> {
    const entity = await this.projectRepository.findOneBy({ id: id });
    entity.status = dto.status;
    entity.reason = dto.reason;

    await this.projectRepository.update(id, entity);
    return await this.findOneById(id);
  }

  async bulkUpdate(ids: string[], dto): Promise<string[]> {
    const entity = await this.projectRepository.update(
      {
        id: In(ids),
      },
      dto,
    );
    return ids;
  }
  async extendDeadline(id: string, days: number) {
    const today = new Date();
    const expiredAt = new Date();
    expiredAt.setDate(today.getDate() + days);

    const entity = await this.projectRepository.update(id, {
      expiredAt: expiredAt,
    });
    return entity;
  }
}
