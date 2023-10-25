import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProjectCostEntity } from 'src/model/project-cost.entity';
import { getConditionsFromPagingRequest, PagingResponse } from 'src/utils/dto';
import {
  GetProjectCostDto,
  PostProjectCostDto,
  PutProjectCostDto,
  ProjectCostDto,
  dto2entity,
} from 'src/dto/project-cost.dto';

@Injectable()
export class ProjectCostService {
  constructor(
    @InjectRepository(ProjectCostEntity)
    private projectCostRepository: Repository<ProjectCostEntity>,
  ) {}

  async findOneById(id: string): Promise<ProjectCostDto> {
    const entity = await this.projectCostRepository.findOne({
      where: { id: id },
      relations: ['project'],
    });
    return new ProjectCostDto(entity);
  }

  async remove(id: string): Promise<void> {
    await this.projectCostRepository.softDelete(id);
  }

  async create(dto: PostProjectCostDto): Promise<ProjectCostDto> {
    const entity = await dto2entity(dto);

    await this.projectCostRepository.save(entity);
    return new ProjectCostDto(entity);
  }

  async read(dto: GetProjectCostDto): Promise<PagingResponse<ProjectCostDto>> {
    const { where, orderField, orderSort, offset, limit, page } =
      getConditionsFromPagingRequest(dto);

    if (dto.projectId) {
      where.project = { id: dto.projectId };
    }

    const list = await this.projectCostRepository.find({
      where: where,
      relations: ['project'],
      withDeleted: dto.isShowDeleted,
      order: { [orderField]: orderSort },
      skip: offset,
      take: limit,
    });

    const entities: ProjectCostDto[] = [];
    for (let i = 0; i < list.length; i++) {
      const entity = list[i];
      entities.push(new ProjectCostDto(entity));
    }

    const totalItem = await this.projectCostRepository.count({ where });
    const totalPage = Math.ceil(totalItem / limit);
    const out = {
      data: entities,
      total_item: totalItem,
      total_page: totalPage,
      current_page: page,
    };

    return out;
  }

  async update(id: string, dto: PutProjectCostDto): Promise<ProjectCostDto> {
    let projectCost = new ProjectCostEntity();
    projectCost = await dto2entity(dto);

    await this.projectCostRepository.update(id, projectCost);
    return await this.findOneById(id);
  }
}
