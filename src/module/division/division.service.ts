import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { DivisionEntity } from 'src/model/division.entity';
import { getConditionsFromPagingRequest, PagingResponse } from 'src/utils/dto';
import {
  dto2entity,
  GetDivisionDto,
  PostDivisionDto,
  PutDivisionDto,
  DivisionDto,
} from 'src/dto/division.dto';

@Injectable()
export class DivisionService {
  constructor(
    @InjectRepository(DivisionEntity)
    private divisionRepository: Repository<DivisionEntity>,
  ) {}

  async findOneById(id: string): Promise<DivisionDto> {
    const entity = await this.divisionRepository.findOneOrFail({
      where: { id },
    });
    return new DivisionDto(entity);
  }

  async remove(id: string): Promise<void> {
    await this.divisionRepository.softDelete(id);
  }

  async create(dto: PostDivisionDto): Promise<DivisionDto> {
    const entity = await dto2entity(dto);

    await this.divisionRepository.save(entity);
    return new DivisionDto(entity);
  }

  async read(dto: GetDivisionDto): Promise<PagingResponse<DivisionDto>> {
    const { where, orderField, orderSort, offset, limit, page } =
      getConditionsFromPagingRequest(dto);

    const list = await this.divisionRepository.find({
      where: where,
      withDeleted: dto.isShowDeleted,
      order: { [orderField]: orderSort },
      skip: offset,
      take: limit,
    });

    const entities: DivisionDto[] = [];
    for (let i = 0; i < list.length; i++) {
      const entity = list[i];
      entities.push(new DivisionDto(entity));
    }

    const totalItem = await this.divisionRepository.count({ where });
    const totalPage = Math.ceil(totalItem / limit);
    const out = {
      data: entities,
      total_item: totalItem,
      total_page: totalPage,
      current_page: page,
    };

    return out;
  }

  async update(id: string, dto: PutDivisionDto): Promise<DivisionDto> {
    const entity = await dto2entity(dto);

    await this.divisionRepository.update(id, entity);
    return await this.findOneById(id);
  }
}
