import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ClientContactEntity } from 'src/model/client-contact.entity';
import { getConditionsFromPagingRequest, PagingResponse } from 'src/utils/dto';
import {
  GetClientContactDto,
  PostClientContactDto,
  PutClientContactDto,
  ClientContactDto,
} from 'src/dto/client-contact.dto';

@Injectable()
export class ClientContactService {
  constructor(
    @InjectRepository(ClientContactEntity)
    private clientRepository: Repository<ClientContactEntity>,
  ) {}

  async findOneById(id: string): Promise<ClientContactDto> {
    const entity = await this.clientRepository.findOneOrFail({
      where: { id },
      relations: ['client'],
    });
    return new ClientContactDto(entity);
  }

  async remove(id: string): Promise<void> {
    await this.clientRepository.softDelete(id);
  }

  async create(dto: PostClientContactDto): Promise<ClientContactDto> {
    const result = await this.clientRepository.save(dto);
    return new ClientContactDto(result);
  }

  async read(
    dto: GetClientContactDto,
  ): Promise<PagingResponse<ClientContactDto>> {
    const { where, orderField, orderSort, offset, limit, page } =
      getConditionsFromPagingRequest(dto);

    if (dto.clientId) {
      where.client = { id: dto.clientId };
    }

    const list = await this.clientRepository.find({
      where: where,
      relations: ['client'],
      withDeleted: dto.isShowDeleted,
      order: { [orderField]: orderSort },
      skip: offset,
      take: limit,
    });

    const entities: ClientContactDto[] = [];
    for (let i = 0; i < list.length; i++) {
      const entity = list[i];
      entities.push(new ClientContactDto(entity));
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

  async update(
    id: string,
    dto: PutClientContactDto,
  ): Promise<ClientContactDto> {
    await this.clientRepository.save(dto);
    return await this.findOneById(id);
  }
}
