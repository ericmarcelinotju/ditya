import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ClientAddressEntity } from 'src/model/client-address.entity';
import { getConditionsFromPagingRequest, PagingResponse } from 'src/utils/dto';
import {
  GetClientAddressDto,
  PostClientAddressDto,
  PutClientAddressDto,
  ClientAddressDto,
  dto2entity,
} from 'src/dto/client-address.dto';

@Injectable()
export class ClientAddressService {
  constructor(
    @InjectRepository(ClientAddressEntity)
    private clientRepository: Repository<ClientAddressEntity>,
  ) {}

  async findOneById(id: string): Promise<ClientAddressDto> {
    const entity = await this.clientRepository.findOneOrFail({
      where: { id },
      relations: ['client'],
    });
    return new ClientAddressDto(entity);
  }

  async remove(id: string): Promise<void> {
    await this.clientRepository.softDelete(id);
  }

  async create(dto: PostClientAddressDto): Promise<ClientAddressDto> {
    const entity = await dto2entity(dto);

    const result = await this.clientRepository.save(entity);
    return new ClientAddressDto(result);
  }

  async read(
    dto: GetClientAddressDto,
  ): Promise<PagingResponse<ClientAddressDto>> {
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

    const entities: ClientAddressDto[] = [];
    for (let i = 0; i < list.length; i++) {
      const entity = list[i];
      entities.push(new ClientAddressDto(entity));
    }

    const totalItem = await this.clientRepository.count({ where });
    const totalPage = Math.ceil(totalItem / limit);
    const out = {
      data: entities,
      totalItem: totalItem,
      totalPage: totalPage,
      currentPage: page,
    };

    return out;
  }

  async update(
    id: string,
    dto: PutClientAddressDto,
  ): Promise<ClientAddressDto> {
    const entity = await dto2entity(dto);
    if(entity.isDefault){
      let clientsAddresses=await this.clientRepository.find({
        where:{isDefault:true}
      })

      for (let i = 0; i < clientsAddresses.length; i++) {
        const address = clientsAddresses[i];
        address.isDefault=false;
        await this.clientRepository.update(address.id,address);
      }

    }

    await this.clientRepository.update(id, entity);
    return await this.findOneById(id);
  }
}
