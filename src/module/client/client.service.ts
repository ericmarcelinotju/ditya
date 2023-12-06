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
  ConfirmClientDTO,
} from 'src/dto/client.dto';
import { CellValue, Workbook } from 'exceljs';
import { ClientAddressEntity } from 'src/model/client-address.entity';
import { ClientContactEntity } from 'src/model/client-contact.entity';

@Injectable()
export class ClientService {
  constructor(
    @InjectRepository(ClientEntity)
    private clientRepository: Repository<ClientEntity>,
    @InjectRepository(ClientContactEntity)
    private clientContactRepository: Repository<ClientContactEntity>,
    @InjectRepository(ClientAddressEntity)
    private clientAddressRepository: Repository<ClientAddressEntity>,
  ) {}

  async findOneById(id: string): Promise<ClientDto> {
    const entity = await this.clientRepository.findOneOrFail({
      where: { id },
      relations: ['addresses', 'contacts', 'contracts'],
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
      withDeleted: dto.isShowDeleted,
      relations: ['contracts'],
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
      totalItem: totalItem,
      totalPage: totalPage,
      currentPage: page,
    };

    return out;
  }

  async update(id: string, dto: PutClientDto): Promise<ClientDto> {
    const entity = await dto2entity(dto);

    await this.clientRepository.update(id, entity);
    return await this.findOneById(id);
  }

  async import(filePath: string): Promise<PostClientDto[]> {
    const workbook = new Workbook();
    await workbook.xlsx.readFile(filePath);

    const worksheet = workbook.worksheets[0];

    const postClientDtos = [];

    for (let i = 1; i <= worksheet.actualRowCount; i++) {
      const rowNumber = i;
      const row = worksheet.getRow(i);
      if (rowNumber === 1) {
        continue;
      }
      const error = [];
      const client = await this.clientRepository.findOneBy({
        code: row.getCell(2).value.toString(),
      });
      if (client != null) error.push('Duplicate client code');

      const coordinateString = row.getCell(16).value;
      const coordinateNumber = [];
      if (coordinateString) {
        const coordinates = coordinateString.toString().split(',');
        for (let j = 0; j < coordinates.length; j++) {
          coordinateNumber.push(Number(coordinates[j]));
        }
      }

      const newClient = {
        error: error,
        code: row.getCell(2).value,
        name: row.getCell(3).value,
        companyType: row.getCell(4).value,
        purchaseType: row.getCell(5).value,
        credit: this.getValue(row.getCell(6).value),
        phoneNumber: row.getCell(7).value,
        email: row.getCell(8).value,
        website: this.getValue(row.getCell(9).value),
        address: {
          name: 'default',
          address: row.getCell(10).value,
          province: row.getCell(11).value,
          city: row.getCell(12).value,
          district: row.getCell(13).value,
          subDistrict: row.getCell(14).value,
          postalCode: row.getCell(15).value,
          coordinates: coordinateNumber,
          isDefault: true,
        },
        contact: {
          name: row.getCell(17).value,
          division: row.getCell(18).value,
          phoneNumber: row.getCell(19).value,
          email: row.getCell(20).value,
        },
      };

      postClientDtos.push(newClient);
    }

    // worksheet.eachRow(async (row, rowNumber) => {

    // });

    // await this.productRepository.manager.transaction(async (tx) => {
    //   // execute queries using transactionalEntityManager
    // });
    return postClientDtos;
  }

  async confirmImport(dto: ConfirmClientDTO[]): Promise<ClientDto[]> {
    for (let i = 0; i < dto.length; i++) {
      const clientDto = dto[i];
      if (clientDto.error.length > 0) continue;

      const clientEntity = await dto2entity(clientDto);
      console.log(clientEntity);
      this.clientRepository.save(clientEntity);
    }

    return null;
  }

  getValue(value: CellValue): any {
    if (value == null) return null;
    if (value['result'] === undefined && value['text'] === undefined)
      return value;
    if (value['result']) return value['result'];
    return value['text'];
  }
}
