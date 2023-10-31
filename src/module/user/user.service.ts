import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserEntity } from 'src/model/user.entity';
import { getConditionsFromPagingRequest, PagingResponse } from 'src/utils/dto';
import {
  dto2entity,
  GetUserDto,
  PostUserDto,
  PutUserDto,
  UserDto,
} from 'src/dto/user.dto';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(UserEntity)
    private userRepository: Repository<UserEntity>,
  ) {}

  async findOneById(id: string): Promise<UserDto> {
    const entity = await this.userRepository.findOneOrFail({
      where: { id },
      relations: ['role', 'role.permissions', 'division'],
    });
    return new UserDto(entity);
  }

  async findOneByUsername(username: string): Promise<UserDto> {
    const entity = await this.userRepository.findOneOrFail({
      where: { username },
      relations: ['role', 'role.permissions', 'division'],
    });
    return new UserDto(entity);
  }

  async remove(id: string): Promise<void> {
    await this.userRepository.softDelete(id);
  }

  async create(dto: PostUserDto): Promise<UserDto> {
    const entity = await dto2entity(dto);

    await this.userRepository.save(entity);
    return new UserDto(entity);
  }

  async read(dto: GetUserDto): Promise<PagingResponse<UserDto>> {
    const { where, orderField, orderSort, offset, limit, page } =
      getConditionsFromPagingRequest(dto);

    if (dto.divisionId) {
      where.division = { id: dto.divisionId };
    }

    const list = await this.userRepository.find({
      relations: ['role', 'division'],
      where: where,
      withDeleted: dto.isShowDeleted,
      order: { [orderField]: orderSort },
      skip: offset,
      take: limit,
    });

    const entities: UserDto[] = [];
    for (let i = 0; i < list.length; i++) {
      const entity = list[i];
      entities.push(new UserDto(entity));
    }

    const totalItem = await this.userRepository.count({ where });
    const totalPage = Math.ceil(totalItem / limit);
    const out = {
      data: entities,
      total_item: totalItem,
      total_page: totalPage,
      current_page: page,
    };

    return out;
  }

  async update(id: string, dto: PutUserDto): Promise<UserDto> {
    const entity = await dto2entity(dto);

    await this.userRepository.update(id, entity);
    return await this.findOneById(id);
  }
}
