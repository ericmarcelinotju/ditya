import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProjectUpdateEntity } from 'src/model/project-update.entity';
import { getConditionsFromPagingRequest, PagingResponse } from 'src/utils/dto';
import {
  GetProjectUpdateDto,
  PostProjectUpdateDto,
  PutProjectUpdateDto,
  ProjectUpdateDto,
  dto2entity,
} from 'src/dto/project-update.dto';
import { ProjectEntity } from 'src/model/project.entity';

@Injectable()
export class ProjectUpdateService {
  constructor(
    @InjectRepository(ProjectUpdateEntity)
    private projectUpdateRepository: Repository<ProjectUpdateEntity>,
  ) {}

  async findOneById(id: string): Promise<ProjectUpdateDto> {
    const entity = await this.projectUpdateRepository.findOneBy({ id });
    return new ProjectUpdateDto(entity);
  }

  async remove(id: string): Promise<void> {
    await this.projectUpdateRepository.softDelete(id);
  }

  async create(dto: PostProjectUpdateDto): Promise<ProjectUpdateDto> {
    const entity = await dto2entity(dto);
    const result = await this.projectUpdateRepository.save(entity);
    return new ProjectUpdateDto(result);
  }

  async read(
    dto: GetProjectUpdateDto,
  ): Promise<PagingResponse<ProjectUpdateDto>> {
    const { where, orderField, orderSort, offset, limit, page } =
      getConditionsFromPagingRequest(dto);

    const list = await this.projectUpdateRepository.find({
      where: where,
      withDeleted: dto.isShowDeleted,
      order: { [orderField]: orderSort },
      skip: offset,
      take: limit,
      relations: ['project'],
    });

    const entities: ProjectUpdateDto[] = [];
    for (let i = 0; i < list.length; i++) {
      const entity = list[i];
      entities.push(new ProjectUpdateDto(entity));
    }

    const totalItem = await this.projectUpdateRepository.count({ where });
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
    dto: PutProjectUpdateDto,
  ): Promise<ProjectUpdateDto> {
    const entity = await dto2entity(dto);
    await this.projectUpdateRepository.update(id, entity);
    return await this.findOneById(id);
  }
}
