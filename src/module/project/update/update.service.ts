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
} from 'src/dto/project-update.dto';

@Injectable()
export class ProjectUpdateService {
  constructor(
    @InjectRepository(ProjectUpdateEntity)
    private productCategoryRepository: Repository<ProjectUpdateEntity>,
  ) {}

  async findOneById(id: string): Promise<ProjectUpdateDto> {
    const entity = await this.productCategoryRepository.findOneBy({ id });
    return new ProjectUpdateDto(entity);
  }

  async remove(id: string): Promise<void> {
    await this.productCategoryRepository.softDelete(id);
  }

  async create(dto: PostProjectUpdateDto): Promise<ProjectUpdateDto> {
    const result = await this.productCategoryRepository.save(dto);
    return new ProjectUpdateDto(result);
  }

  async read(
    dto: GetProjectUpdateDto,
  ): Promise<PagingResponse<ProjectUpdateDto>> {
    const { where, orderField, orderSort, offset, limit, page } =
      getConditionsFromPagingRequest(dto);

    const list = await this.productCategoryRepository.find({
      where: where,
      withDeleted: dto.isShowDeleted,
      order: { [orderField]: orderSort },
      skip: offset,
      take: limit,
    });

    const entities: ProjectUpdateDto[] = [];
    for (let i = 0; i < list.length; i++) {
      const entity = list[i];
      entities.push(new ProjectUpdateDto(entity));
    }

    const totalItem = await this.productCategoryRepository.count({ where });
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
    await this.productCategoryRepository.update(id, dto);
    return await this.findOneById(id);
  }
}
