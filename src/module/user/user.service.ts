import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserEntity } from 'src/model/user.entity';
import { getConditionsFromPagingRequest, PagingResponse } from 'src/utils/dto';
import {
  ConfirmUserDTO,
  dto2entity,
  GetUserDto,
  PostUserDto,
  PutUserDto,
  UserDto,
} from 'src/dto/user.dto';
import { CellValue, Workbook } from 'exceljs';
import { RoleEntity } from 'src/model/role.entity';
import { DivisionEntity } from 'src/model/division.entity';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(UserEntity)
    private userRepository: Repository<UserEntity>,
    @InjectRepository(RoleEntity)
    private roleRepository: Repository<RoleEntity>,
    @InjectRepository(DivisionEntity)
    private divisionRepository: Repository<DivisionEntity>,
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
      totalItem: totalItem,
      totalPage: totalPage,
      currentPage: page,
    };

    return out;
  }

  async update(id: string, dto: PutUserDto): Promise<UserDto> {
    const entity = await dto2entity(dto);

    await this.userRepository.update(id, entity);
    return await this.findOneById(id);
  }

  async import(filePath: string): Promise<PostUserDto[]> {
    const workbook = new Workbook();
    await workbook.xlsx.readFile(filePath);

    const worksheet = workbook.worksheets[0];

    const postUserDtos = [];

    for (let i = 1; i <= worksheet.actualRowCount; i++) {
      const rowNumber = i;
      const row = worksheet.getRow(i);
      if (rowNumber === 1) {
        continue;
      }
      const error = [];
      const user = await this.userRepository.findOneBy({
        username: row.getCell(2).value.toString(),
      });
      if (user != null) error.push('Duplicate username');

      const phone = await this.userRepository.findOneBy({
        phone: row.getCell(4).value.toString(),
      });
      if (phone != null) error.push('Duplicate phone');

      const role = await this.roleRepository.findOneBy({
        code: row.getCell(7).value.toString(),
      });
      if (role == null) error.push('Role Not Found');

      const division = await this.divisionRepository.findOneBy({
        code: row.getCell(8).value.toString(),
      });
      if (division == null) error.push('Division Not Found');

      const newUser = {
        error: error,
        username: row.getCell(2).value,
        email: this.getValue(row.getCell(3).value),
        phone: row.getCell(4).value,
        firstName: row.getCell(5).value,
        lastName: row.getCell(6).value,
        roleId: role != null ? role.id : null,
        role: role != null ? role.code : null,
        divisionId: division != null ? division.id : null,
        division: division != null ? division.code : null,
        password: row.getCell(9).value,
      };

      postUserDtos.push(newUser);
    }
    return postUserDtos;
  }

  async confirmImport(dtos: ConfirmUserDTO[]): Promise<UserDto[]> {
    const userDtos = [];
    for (let i = 0; i < dtos.length; i++) {
      const dto = dtos[i];
      if (dto.error.length > 0) continue;
      const entity = await dto2entity(dto);
      try {
        await this.userRepository.save(entity);
      } catch (err) {
        return err.detail;
      }
      userDtos.push(new UserDto(entity));
    }

    return userDtos;
  }

  getValue(value: CellValue): any {
    if (value == null) return null;
    if (value['result'] === undefined && value['text'] === undefined)
      return value;
    if (value['result']) return value['result'];
    return value['text'];
  }
}
