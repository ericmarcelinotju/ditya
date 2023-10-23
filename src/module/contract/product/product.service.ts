import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import {
  ContractProductDto,
  GetContractProductDto,
  PostContractProductDto,
  PutContractProductDto,
  dto2entity,
} from 'src/dto/contract-product.dto';
import { ContractProductEntity } from 'src/model/contract-product.entity';
import { PagingResponse, getConditionsFromPagingRequest } from 'src/utils/dto';
import { Repository } from 'typeorm';

@Injectable()
export class ContractProductService {
  constructor(
    @InjectRepository(ContractProductEntity)
    private contractProductRepository: Repository<ContractProductEntity>,
  ) {}

  async findOneById(id: string): Promise<ContractProductDto> {
    const entity = await this.contractProductRepository.findOneOrFail({
      where: { id: id },
      relations: ['product', 'contract'],
    });
    console.log(entity);
    return new ContractProductDto(entity);
  }

  async remove(id: string): Promise<void> {
    await this.contractProductRepository.softDelete(id);
  }

  async create(dto: PostContractProductDto): Promise<ContractProductDto> {
    const entity = await dto2entity(dto);
    const result = await this.contractProductRepository.save(entity);
    return new ContractProductDto(result);
  }

  async read(
    dto: GetContractProductDto,
  ): Promise<PagingResponse<ContractProductDto>> {
    const { where, orderField, orderSort, offset, limit, page } =
      getConditionsFromPagingRequest(dto);

    const list = await this.contractProductRepository.find({
      where: where,
      withDeleted: dto.isShowDeleted,
      order: { [orderField]: orderSort },
      skip: offset,
      take: limit,
      relations: ['contract', 'product'],
    });

    const entities: ContractProductDto[] = [];
    for (let i = 0; i < list.length; i++) {
      const entity = list[i];
      entities.push(new ContractProductDto(entity));
    }

    const totalItem = await this.contractProductRepository.count({ where });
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
    dto: PutContractProductDto,
  ): Promise<ContractProductDto> {
    const entity = await dto2entity(dto);
    await this.contractProductRepository.update(id, entity);
    return await this.findOneById(id);
  }
}
