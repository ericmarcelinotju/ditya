import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ClientEntity } from 'src/model/client.entity';
import { getConditionsFromPagingRequest, PagingResponse } from 'src/utils/dto';
import {
  dto2entity,
  GetClientDto,
  PostClientDto,
  PutClientDto,
  ClientDto,
} from 'src/dto/client.dto';

@Injectable()
export class ClientService {
  constructor(
    @InjectRepository(ClientEntity)
    private clientRepository: Repository<ClientEntity>,
  ) {}

  async findOneById(id: string): Promise<ClientDto> {
    const entity = await this.clientRepository.findOneOrFail({
      where: { id },
      relations: ['addresses', 'contacts'],
    });
    return new ClientDto(entity);
  }

  async remove(id: string): Promise<void> {
    await this.clientRepository.softDelete(id);
  }

  async create(dto: PostClientDto): Promise<ClientDto> {
    const entity = await dto2entity(dto);

    await this.clientRepository.save(entity);
    return new ClientDto(entity);
  }

  async read(dto: GetClientDto): Promise<PagingResponse<ClientDto>> {
    const { where, orderField, orderSort, offset, limit, page } =
      getConditionsFromPagingRequest(dto);

    const list = await this.clientRepository.find({
      where: where,
      relations: ['addresses', 'contacts'],
      withDeleted: dto.isShowDeleted,
      order: { [orderField]: orderSort },
      skip: offset,
      take: limit,
    });

    const entities: ClientDto[] = [];
    for (let i = 0; i < list.length; i++) {
      const entity = list[i];
      entities.push(new ClientDto(entity));
    }

    const totalItem = await this.clientRepository.count({ where });
    const totalPage = Math.ceil(totalItem / limit);
    const out = {
      data: entities,
      total_item: totalItem,
      total_page: totalPage,
      current_page: page,
    };

    return out;
  }

  async update(id: string, dto: PutClientDto): Promise<ClientDto> {
    const entity = await dto2entity(dto);

    await this.clientRepository.update(id, entity);
    return await this.findOneById(id);
  }
}
