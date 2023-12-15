import { Injectable, UnprocessableEntityException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { getConditionsFromPagingRequest, PagingResponse } from 'src/utils/dto';
import { QuotationEntity } from 'src/model/quotation.entity';
import {
  dto2entity,
  GetQuotationDto,
  PostQuotationDto,
  QuotationDto,
  PutQuotationDto,
} from 'src/dto/quotation.dto';
import { UserDto } from 'src/dto/user.dto';
import { QuotationStatus } from 'src/constant/enum';
import { UserEntity } from 'src/model/user.entity';

@Injectable()
export class QuotationService {
  constructor(
    @InjectRepository(QuotationEntity)
    private quotationRepository: Repository<QuotationEntity>,
  ) {}

  async findOneById(id: string): Promise<QuotationDto> {
    const entity = await this.quotationRepository.findOneOrFail({
      where: { id },
      relations: [
        'project',
        'createdBy',
        'approvedBy',
        'quotationProducts',
        'quotationProducts.product',
        'quotationProducts.tier',
      ],
      order: {
        quotationProducts: { createdAt: 'ASC' },
      },
    });
    return new QuotationDto(entity);
  }

  async remove(id: string): Promise<void> {
    await this.quotationRepository.softDelete(id);
  }

  async create(dto: PostQuotationDto, user: UserDto): Promise<void> {
    const entity = dto2entity(dto);

    entity.createdBy = new UserEntity();
    entity.createdBy.id = user.id;

    await this.quotationRepository.save(entity);
    return;
  }

  async read(dto: GetQuotationDto): Promise<PagingResponse<QuotationDto>> {
    const { where, orderField, orderSort, offset, limit, page } =
      getConditionsFromPagingRequest(dto);

    if (dto.project_id) {
      where.project = { id: dto.project_id };
    }

    if (dto.product_id) {
      where.quotationProducts = { product: { id: dto.product_id } };
    }

    const list = await this.quotationRepository.find({
      where: where,
      withDeleted: dto.isShowDeleted,
      relations: [
        'project',
        'createdBy',
        'approvedBy',
        'quotationProducts',
        'quotationProducts.product',
        'quotationProducts.tier',
      ],
      order: {
        [orderField]: orderSort,
        quotationProducts: { createdAt: 'ASC' },
      },
      skip: offset,
      take: limit,
    });

    const entities: QuotationDto[] = [];
    for (let i = 0; i < list.length; i++) {
      const entity = list[i];
      entities.push(new QuotationDto(entity));
    }

    const totalItem = await this.quotationRepository.count({ where });
    const totalPage = Math.ceil(totalItem / limit);
    const out = {
      data: entities,
      totalItem: totalItem,
      totalPage: totalPage,
      currentPage: page,
    };

    return out;
  }

  async update(id: string, dto: PutQuotationDto): Promise<void> {
    const entity = dto2entity(dto);
    const quotationEntity = await this.quotationRepository.findOneBy({
      id: id,
    });
    if (quotationEntity.revision > 1)
      throw new UnprocessableEntityException('Quotation revision max');

    Object.assign(quotationEntity, entity);

    quotationEntity.revision++;

    await this.quotationRepository.save(quotationEntity);
    return;
  }

  async send(id: string): Promise<void> {
    const oldQuotation = await this.findOneById(id);
    if (oldQuotation.status != QuotationStatus.DRAFT) {
      throw new UnprocessableEntityException('must sent from draft');
    }
    await this.quotationRepository.update(id, {
      status: QuotationStatus.SENT,
    });
    return;
  }

  async approve(id: string, user: UserDto): Promise<void> {
    const oldQuotation = await this.findOneById(id);
    if (oldQuotation.status != QuotationStatus.SENT) {
      throw new UnprocessableEntityException('must sent first');
    }
    await this.quotationRepository.update(id, {
      status: QuotationStatus.APPROVED,
      approvedBy: { id: user.id },
    });
    return;
  }

  async accept(id: string, file: string): Promise<void> {
    const oldQuotation = await this.findOneById(id);
    if (oldQuotation.status != QuotationStatus.APPROVED) {
      throw new UnprocessableEntityException('must approved by manager first');
    }
    await this.quotationRepository.update(id, {
      status: QuotationStatus.ACCEPTED,
      approvalAttachment: file,
    });
    return;
  }
}
