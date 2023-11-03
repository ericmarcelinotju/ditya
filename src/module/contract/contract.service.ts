import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import {
  ContractDto,
  GetContractDto,
  PostContractDto,
  PutContractDto,
  dto2entity,
} from 'src/dto/contract.dto';
import { ContractEntity } from 'src/model/contract.entity';
import { PagingResponse, getConditionsFromPagingRequest } from 'src/utils/dto';
import { Repository } from 'typeorm';

@Injectable()
export class ContractService {
  constructor(
    @InjectRepository(ContractEntity)
    private contractRepository: Repository<ContractEntity>,
  ) {}

  async findOneById(id: string): Promise<ContractDto> {
    const entity = await this.contractRepository.findOneOrFail({
      where: { id: id },
      relations: ['project', 'contract', 'client'],
    });
    return new ContractDto(entity);
  }

  async remove(id: string): Promise<void> {
    await this.contractRepository.softDelete(id);
  }

  async create(dto: PostContractDto, file: string): Promise<ContractDto> {
    const entity = await dto2entity(dto);
    entity.attachment = file;
    const result = await this.contractRepository.save(entity);
    return new ContractDto(result);
  }

  async read(dto: GetContractDto): Promise<PagingResponse<ContractDto>> {
    const { where, orderField, orderSort, offset, limit, page } =
      getConditionsFromPagingRequest(dto);

    const list = await this.contractRepository.find({
      where: where,
      withDeleted: dto.isShowDeleted,
      order: { [orderField]: orderSort },
      skip: offset,
      take: limit,
      relations: ['project', 'contract', 'client', 'contract'],
    });

    const entities: ContractDto[] = [];
    for (let i = 0; i < list.length; i++) {
      const entity = list[i];
      entities.push(new ContractDto(entity));
    }

    const totalItem = await this.contractRepository.count({ where });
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
    dto: PutContractDto,
    attachment: string,
  ): Promise<ContractDto> {
    const entity = await dto2entity(dto);
    entity.attachment = attachment;
    await this.contractRepository.update(id, entity);
    return await this.findOneById(id);
  }
}
