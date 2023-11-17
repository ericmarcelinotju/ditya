import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProductEntity } from 'src/model/product.entity';
import { getConditionsFromPagingRequest, PagingResponse } from 'src/utils/dto';
import {
  dto2entity,
  GetProductDto,
  PostProductDto,
  PutProductDto,
  ProductDto,
  AddVariantDto,
} from 'src/dto/product.dto';
import { VariantEntity } from 'src/model/variant.entity';
import { ProductCategoryEntity } from 'src/model/product-category.entity';
import { ProductTierEntity } from 'src/model/product-tier.entity';
import Decimal from 'decimal.js';
import Excel from 'exceljs';

@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(ProductEntity)
    private productRepository: Repository<ProductEntity>,
    @InjectRepository(VariantEntity)
    private variantRepository: Repository<VariantEntity>,
    @InjectRepository(ProductCategoryEntity)
    private productCategoryRepository: Repository<ProductCategoryEntity>,
    @InjectRepository(ProductTierEntity)
    private productTierRepository: Repository<ProductTierEntity>,
  ) {}

  async findOneById(id: string): Promise<ProductDto> {
    const entity = await this.productRepository.findOneOrFail({
      where: { id },
      relations: ['category', 'variants', 'tiers'],
    });

    return new ProductDto(entity);
  }

  async remove(id: string): Promise<void> {
    await this.productRepository.softDelete(id);
  }

  async create(dto: PostProductDto): Promise<ProductDto> {
    const entity = dto2entity(dto);

    const category = await this.productCategoryRepository.findOneByOrFail({
      id: dto.categoryId,
    });

    let code = category.code;
    const variants = [];
    for (let i = 0; i < dto.variants.length; i++) {
      const variantList = dto.variants[i];
      for (let j = 0; j < variantList.length; j++) {
        const variantEntity = await this.variantRepository.findOneByOrFail({
          id: variantList[j].id,
        });
        code = code.concat(variantEntity.code);
        variants.push(variantEntity);
      }
    }
    entity.variants = variants;
    entity.code = code;
    await this.productTierRepository.save(entity.tiers);
    await this.productRepository.save(entity);
    return await this.findOneById(entity.id);
  }

  async read(dto: GetProductDto): Promise<PagingResponse<ProductDto>> {
    const { where, orderField, orderSort, offset, limit, page } =
      getConditionsFromPagingRequest(dto);

    if (dto.categoryCode) {
      where.category = { code: dto.categoryCode };
    }
    const [list, totalItem] = await this.productRepository.findAndCount({
      where: where,
      order: {
        [orderField]: orderSort,
      },
      withDeleted: true,
      relations: ['category', 'variants', 'tiers'],
      skip: offset,
      take: limit,
    });

    const entities: ProductDto[] = [];
    for (let i = 0; i < list.length; i++) {
      const entity = list[i];
      entities.push(new ProductDto(entity));
    }
    const totalPage = Math.ceil(totalItem / limit);
    const out = {
      data: entities,
      totalItem: totalItem,
      totalPage: totalPage,
      currentPage: page,
    };

    return out;
  }

  async update(id: string, dto: PutProductDto): Promise<ProductDto> {
    const entity = dto2entity(dto);
    const category = await this.productCategoryRepository.findOneByOrFail({
      id: dto.categoryId,
    });
    let code = category.code;
    const variants = [];
    for (let i = 0; i < dto.variants.length; i++) {
      const variantList = dto.variants[i];
      for (let j = 0; j < variantList.length; j++) {
        const variantEntity = await this.variantRepository.findOneByOrFail({
          id: variantList[j].id,
        });
        code = code.concat(variantEntity.code);
        variants.push(variantEntity);
      }
    }

    const tiers = [];
    dto.tiers.forEach((tier) => {
      const productTier = new ProductTierEntity();
      productTier.discRate = tier.discRate;
      productTier.moq = tier.moq;
      productTier.name = tier.name;
      productTier.price = new Decimal(tier.price);
      productTier.type = tier.type;
      tiers.push(productTier);
    });
    const tier = await this.productTierRepository.save(tiers);
    entity.tiers = tiers;
    entity.code = code;
    entity.id = id;

    await this.productRepository.save(entity);

    return await this.findOneById(id);
  }

  async addVariant(id: string, dto: AddVariantDto): Promise<ProductDto> {
    const entity = await this.productRepository.findOneOrFail({
      where: { id: id },
    });
    const variants = [];
    for (let i = 0; i < dto.variants.length; i++) {
      const variantId = dto.variants[i];
      const variantEntity = await this.variantRepository.findOneOrFail({
        where: { id: variantId },
      });
      variants.push(variantEntity);
    }
    entity.variants = variants;
    this.productRepository.save(entity);
    return new ProductDto(entity);
  }

  async import(filePath: string) {
    const workbook = new Excel.Workbook();
    await workbook.xlsx.readFile(filePath);

    const worksheet = workbook.worksheets[0];

    worksheet.eachRow((row, rowNumber) => {
      if (rowNumber === 1) {
        return;
      }

      updateUsers.push({
        email: row.getCell(1).value.toString(),
        deposit: parseInt(row.getCell(2).value.toString()),
      });
    });

    await this.productRepository.manager.transaction(async (tx) => {
      // execute queries using transactionalEntityManager
    });
  }
}
