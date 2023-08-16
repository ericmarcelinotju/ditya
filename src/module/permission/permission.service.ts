import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PermissionEntity } from 'src/model/permission.entity';
import {
  dto2entity,
  getConditionsFromPagingRequest,
  PagingResponse,
} from 'src/utils/dto';
import {
  GetPermissionDto,
  PostPermissionDto,
  PutPermissionDto,
  PermissionDto,
} from 'src/dto/permission.dto';

@Injectable()
export class PermissionService {
  constructor(
    @InjectRepository(PermissionEntity)
    private permissionRepository: Repository<PermissionEntity>,
  ) {}

  findOneById(id: string): Promise<PermissionDto> {
    return this.permissionRepository.findOneBy({ id });
  }

  async remove(id: string): Promise<void> {
    await this.permissionRepository.softDelete(id);
  }

  async create(dto: PostPermissionDto): Promise<PermissionDto> {
    const permission = new PermissionEntity();
    dto2entity(dto, permission);

    await this.permissionRepository.save(permission);
    return permission;
  }

  async read(dto: GetPermissionDto): Promise<PagingResponse<PermissionDto>> {
    const { where, orderField, orderSort, offset, limit, page } =
      getConditionsFromPagingRequest(dto);

    const list = await this.permissionRepository.find({
      where: where,
      withDeleted: dto.isShowDeleted,
      order: { [orderField]: orderSort },
      skip: offset,
      take: limit,
    });

    const totalItem = await this.permissionRepository.count({ where });
    const totalPage = Math.ceil(totalItem / limit);
    const out = {
      data: list,
      totalItem: totalItem,
      totalPage: totalPage,
      currentPage: page,
    };

    return out;
  }

  async update(id: string, dto: PutPermissionDto): Promise<PermissionDto> {
    const permission = new PermissionEntity();
    dto2entity(dto, permission);

    await this.permissionRepository.update(id, permission);
    return await this.findOneById(id);
  }
}
