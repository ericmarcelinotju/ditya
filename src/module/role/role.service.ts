import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RoleEntity } from 'src/model/role.entity';
import { getConditionsFromPagingRequest, PagingResponse } from 'src/utils/dto';
import { GetRoleDto, PostRoleDto, PutRoleDto, RoleDto } from 'src/dto/role.dto';
import { PermissionEntity } from 'src/model/permission.entity';

@Injectable()
export class RoleService {
  constructor(
    @InjectRepository(RoleEntity)
    private roleRepository: Repository<RoleEntity>,
  ) {}

  findOneById(id: string): Promise<RoleDto> {
    return this.roleRepository.findOne({
      relations: ['permissions'],
      where: { id },
    });
  }

  findOneByCode(code: string): Promise<RoleDto | undefined> {
    return this.roleRepository.findOne({
      relations: ['permissions'],
      where: { code },
    });
  }

  async remove(id: string): Promise<void> {
    await this.roleRepository.softDelete(id);
  }

  async create(dto: PostRoleDto): Promise<RoleDto> {
    const permissions: PermissionEntity[] = [];
    for (const permissionId of dto.permissionIds) {
      const permission = new PermissionEntity();
      permission.id = permissionId;
      permissions.push(permission);
    }

    const result = await this.roleRepository.save({
      ...dto,
      permissions,
    });
    return result;
  }

  async read(dto: GetRoleDto): Promise<PagingResponse<RoleDto>> {
    const { where, orderField, orderSort, offset, limit, page } =
      getConditionsFromPagingRequest(dto);

    const list = await this.roleRepository.find({
      relations: ['permissions'],
      where: where,
      withDeleted: dto.isShowDeleted,
      order: { [orderField]: orderSort },
      skip: offset,
      take: limit,
    });

    const totalItem = await this.roleRepository.count({ where });
    const totalPage = Math.ceil(totalItem / limit);
    const out = {
      data: list,
      total_item: totalItem,
      total_page: totalPage,
      current_page: page,
    };

    return out;
  }

  async update(id: string, dto: PutRoleDto): Promise<RoleDto> {
    // Delete all relationship first
    await this.roleRepository.save({
      ...dto,
      id,
    });

    const permissions: PermissionEntity[] = [];
    for (const permissionId of dto.permissionIds) {
      const permission = new PermissionEntity();
      permission.id = permissionId;
      permissions.push(permission);
    }

    await this.roleRepository.save({
      ...dto,
      permissions,
    });
    return await this.findOneById(id);
  }
}
