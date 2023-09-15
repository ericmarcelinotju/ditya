import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProjectCostEntity } from 'src/model/project-cost.entity';
import {
  dto2entity,
  getConditionsFromPagingRequest,
  PagingResponse,
} from 'src/utils/dto';
import {
  GetProjectCostDto,
  PostProjectCostDto,
  PutProjectCostDto,
  ProjectCostDto,
} from 'src/dto/project-cost.dto';

@Injectable()
export class ProjectCostService {
  constructor(
    @InjectRepository(ProjectCostEntity)
    private projectCostRepository: Repository<ProjectCostEntity>,
  ) {}

  async findOneById(id: string): Promise<ProjectCostDto> {
    const entity = await this.projectCostRepository.findOneBy({ id });
    return new ProjectCostDto(entity);
  }

  async remove(id: string): Promise<void> {
    await this.projectCostRepository.softDelete(id);
  }

  async create(dto: PostProjectCostDto): Promise<ProjectCostDto> {
    const entity = new ProjectCostEntity();
    dto2entity(dto, entity);

    await this.projectCostRepository.save(entity);
    return new ProjectCostDto(entity);
  }

  async read(dto: GetProjectCostDto): Promise<PagingResponse<ProjectCostDto>> {
    const { where, orderField, orderSort, offset, limit, page } =
      getConditionsFromPagingRequest(dto);

    const list = await this.projectCostRepository.find({
      where: where,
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
      totalItem: totalItem,
      totalPage: totalPage,
      currentPage: page,
    };

    return out;
  }

  async update(id: string, dto: PutProjectCostDto): Promise<ProjectCostDto> {
    const projectCost = new ProjectCostEntity();
    dto2entity(dto, projectCost);

    await this.projectCostRepository.update(id, projectCost);
    return await this.findOneById(id);
  }
}
