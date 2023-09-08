import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { getConditionsFromPagingRequest, PagingResponse } from 'src/utils/dto';
import { ProjectEntity } from 'src/model/project.entity';
import {
  dto2entity,
  GetProjectDto,
  PostProjectDto,
  ProjectDto,
  PutProjectDto,
} from 'src/dto/project.dto';

@Injectable()
export class ProjectService {
  constructor(
    @InjectRepository(ProjectEntity)
    private projectRepository: Repository<ProjectEntity>,
  ) {}

  async findOneById(id: string): Promise<ProjectDto> {
    const entity = await this.projectRepository.findOneOrFail({
      where: { id },
      relations: ['costs', 'updates'],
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

    if (dto.clientId) {
      where.client = { id: dto.clientId };
    }

    if (dto.userId) {
      where.user = { id: dto.userId };
    }

    const list = await this.projectRepository.find({
      where: where,
      relations: ['costs', 'updates'],
      withDeleted: dto.isShowDeleted,
      order: { [orderField]: orderSort },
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

  async update(id: string, dto: PutProjectDto): Promise<ProjectDto> {
    const entity = dto2entity(dto);

    await this.projectRepository.update(id, entity);
    return await this.findOneById(id);
  }
}
