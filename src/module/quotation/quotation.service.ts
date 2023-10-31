import { Injectable } from '@nestjs/common';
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

  async create(dto: PostQuotationDto): Promise<QuotationDto> {
    const entity = dto2entity(dto);

    await this.quotationRepository.save(entity);
    return new QuotationDto(entity);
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
      total_item: totalItem,
      total_page: totalPage,
      current_page: page,
    };

    return out;
  }

  async update(id: string, dto: PutQuotationDto): Promise<QuotationDto> {
    const entity = dto2entity(dto);

    await this.quotationRepository.update(id, entity);
    return await this.findOneById(id);
  }

  async approveManager(id: string, user: UserDto): Promise<void> {
    console.log(id, user.id);
    await this.quotationRepository.update(id, {
      approveManager: true,
      approvedBy: { id: user.id },
    });
    return;
  }

  async approveClient(id: string, file: string): Promise<void> {
    await this.quotationRepository.update(id, {
      approveClient: true,
      approvalAttachment: file,
    });
    return;
  }
}
