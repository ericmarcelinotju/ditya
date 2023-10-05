import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SaleEntity } from 'src/model/sale.entity';
import { getConditionsFromPagingRequest, PagingResponse } from 'src/utils/dto';
import {
  dto2entity,
  GetSaleDto,
  PostSaleDto,
  PutSaleDto,
  SaleDto,
} from 'src/dto/sale.dto';

@Injectable()
export class SaleService {
  constructor(
    @InjectRepository(SaleEntity)
    private saleRepository: Repository<SaleEntity>,
  ) {}

  async findOneById(id: string): Promise<SaleDto> {
    const entity = await this.saleRepository.findOneOrFail({
      where: { id },
      relations: ['client', 'project'],
    });
    return new SaleDto(entity);
  }

  async remove(id: string): Promise<void> {
    await this.saleRepository.softDelete(id);
  }

  async create(dto: PostSaleDto): Promise<SaleDto> {
    const entity = await dto2entity(dto);

    await this.saleRepository.save(entity);
    return new SaleDto(entity);
  }

  async read(dto: GetSaleDto): Promise<PagingResponse<SaleDto>> {
    const { where, orderField, orderSort, offset, limit, page } =
      getConditionsFromPagingRequest(dto);

    const list = await this.saleRepository.find({
      where: where,
      withDeleted: dto.isShowDeleted,
      order: { [orderField]: orderSort },
      skip: offset,
      take: limit,
    });

    const entities: SaleDto[] = [];
    for (let i = 0; i < list.length; i++) {
      const entity = list[i];
      entities.push(new SaleDto(entity));
    }

    const totalItem = await this.saleRepository.count({ where });
    const totalPage = Math.ceil(totalItem / limit);
    const out = {
      data: entities,
      total_item: totalItem,
      total_page: totalPage,
      current_page: page,
    };

    return out;
  }

  async update(id: string, dto: PutSaleDto): Promise<SaleDto> {
    const entity = await dto2entity(dto);

    await this.saleRepository.update(id, entity);
    return await this.findOneById(id);
  }
}
