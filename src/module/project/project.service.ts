import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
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
import { AuthDto } from 'src/dto/auth.dto';

@Injectable()
export class ProjectService {
  constructor(
    @InjectRepository(ProjectEntity)
    private projectRepository: Repository<ProjectEntity>,
    @InjectRepository(ProjectUpdateEntity)
    private projectUpdateRepository: Repository<ProjectUpdateEntity>,
  ) {}

  async findOneById(id: string): Promise<ProjectDto> {
    console.log(id);
    const entity = await this.projectRepository.findOneOrFail({
      where: { id },
      relations: [
        'client',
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

    await this.projectRepository.save(entity);
    return new ProjectDto(entity);
  }

  async read(dto: GetProjectDto): Promise<PagingResponse<ProjectDto>> {
    const { where, orderField, orderSort, offset, limit, page } =
      getConditionsFromPagingRequest(dto);

    if (dto.client_id) {
      where.client = { id: dto.client_id };
    }

    if (dto.user_id) {
      where.user = { id: dto.user_id };
    }

    const list = await this.projectRepository.find({
      where: where,
      withDeleted: dto.isShowDeleted,
      relations: ['client', 'user', 'tasks', 'quotations'],
      order: {
        [orderField]: orderSort,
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
      total_item: totalItem,
      total_page: totalPage,
      current_page: page,
    };

    return out;
  }

  async update(
    id: string,
    dto: PutProjectDto,
    user: AuthDto,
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
}
