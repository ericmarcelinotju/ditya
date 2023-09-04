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
    private productCategoryRepository: Repository<ProjectCostEntity>,
  ) {}

  async findOneById(id: string): Promise<ProjectCostDto> {
    const entity = await this.productCategoryRepository.findOneBy({ id });
    return new ProjectCostDto(entity);
  }

  async remove(id: string): Promise<void> {
    await this.productCategoryRepository.softDelete(id);
  }

  async create(dto: PostProjectCostDto): Promise<ProjectCostDto> {
    const entity = new ProjectCostEntity();
    dto2entity(dto, entity);

    await this.productCategoryRepository.save(entity);
    return new ProjectCostDto(entity);
  }

  async read(dto: GetProjectCostDto): Promise<PagingResponse<ProjectCostDto>> {
    const { where, orderField, orderSort, offset, limit, page } =
      getConditionsFromPagingRequest(dto);

    const list = await this.productCategoryRepository.find({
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

    const totalItem = await this.productCategoryRepository.count({ where });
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
    const productCategory = new ProjectCostEntity();
    dto2entity(dto, productCategory);

    await this.productCategoryRepository.update(id, productCategory);
    return await this.findOneById(id);
  }
}
