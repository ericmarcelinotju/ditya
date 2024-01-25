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
  ConfirmProductDto,
} from 'src/dto/product.dto';
import { VariantEntity } from 'src/model/variant.entity';
import { ProductCategoryEntity } from 'src/model/product-category.entity';
import { ProductTierEntity } from 'src/model/product-tier.entity';
import Decimal from 'decimal.js';
import { CellValue, Workbook } from 'exceljs';
import { VariantDto } from 'src/dto/variant.dto';
import * as dateUtils from 'src/utils/date';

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
    if (!dto.code) {
      entity.code = code;
    }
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
      withDeleted: false,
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
      productTier.discRate = new Decimal(tier.discRate);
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

  async import(filePath: string): Promise<PostProductDto[]> {
    const workbook = new Workbook();
    await workbook.xlsx.readFile(filePath);

    const worksheet = workbook.worksheets[0];

    const postProductDtos = [];

    for (let i = 1; i <= worksheet.actualRowCount; i++) {
      const rowNumber = i;
      const row = worksheet.getRow(i);
      if (rowNumber === 1 || rowNumber === 2 || rowNumber === 3) {
        continue;
      }
      const error = [];
      const variantsResult = [];
      let variantCode = '';
      const variants = [];
      const variantCodes = row.getCell(25).value.toString().split(',');
      for (let j = 0; j < variantCodes.length; j++) {
        const variant = await this.variantRepository.findOneBy({
          code: variantCodes[j],
        });
        variants.push(new VariantDto(variant));
        variantCode = variantCode.concat(variantCodes[j]);
      }
      variantsResult.push(variants);

      const categoryCode = row.getCell(26).value.toString();
      const categoryEntity = await this.productCategoryRepository.findOneBy({
        code: categoryCode,
      });

      const productCode = categoryCode + variantCode;
      const product = await this.productRepository.findOneBy({
        code: productCode,
      });
      if (product) {
        error.push('Product Duplicate');
      }

      const entryDate = this.getValue(row.getCell(27).value);
      const expDate = this.getValue(row.getCell(28).value);

      const newProduct = {
        error: error,
        code: productCode,
        name: row.getCell(2).value,
        description: row.getCell(3).value,
        sku: row.getCell(4).value,
        unitCode: row.getCell(5).value,
        contain: row.getCell(6).value,
        unit: row.getCell(7).value,
        hsCode: row.getCell(8).value,
        stock: row.getCell(9).value,
        price: row.getCell(10).value,
        cost: row.getCell(11).value,
        bmTariff: row.getCell(12).value,
        rateCOGS: row.getCell(13).value,
        insurance: this.getValue(row.getCell(14).value),
        freight: this.getValue(row.getCell(15).value),
        bmDuty: this.getValue(row.getCell(16).value),
        ppn: this.getValue(row.getCell(17).value),
        pph22: this.getValue(row.getCell(18).value),
        repack: this.getValue(row.getCell(19).value),
        others: this.getValue(row.getCell(20).value),
        subTotal: this.getValue(row.getCell(21).value),
        cogs: this.getValue(row.getCell(22).value),
        sellPrice: this.getValue(row.getCell(23).value),
        publishPrice: this.getValue(row.getCell(24).value),
        variants: variantsResult,
        categoryId: categoryEntity.id,
        categoryName: categoryEntity.name,
        entryDate: entryDate == null ? '' : dateUtils.toString(entryDate),
        expDate: expDate == null ? '' : dateUtils.toString(expDate),
        batchNumber: this.getValue(row.getCell(29).value),
        tiers: [
          {
            name: 'tier 1',
            type: 'regular',
            moq: this.getValue(row.getCell(30).value),
            discRate: this.getValue(row.getCell(31).value),
            price: this.getValue(row.getCell(32).value),
          },
          {
            name: 'tier 2',
            type: 'regular',
            moq: this.getValue(row.getCell(33).value),
            discRate: this.getValue(row.getCell(34).value),
            price: this.getValue(row.getCell(35).value),
          },
          {
            name: 'tier 3',
            type: 'regular',
            moq: this.getValue(row.getCell(36).value),
            discRate: this.getValue(row.getCell(37).value),
            price: this.getValue(row.getCell(38).value),
          },
          {
            name: 'tier 1',
            type: 'irregular',
            moq: this.getValue(row.getCell(39).value),
            discRate: this.getValue(row.getCell(40).value),
            price: this.getValue(row.getCell(41).value),
          },
          {
            name: 'tier 2',
            type: 'irregular',
            moq: this.getValue(row.getCell(42).value),
            discRate: this.getValue(row.getCell(43).value),
            price: this.getValue(row.getCell(44).value),
          },
          {
            name: 'tier 3',
            type: 'irregular',
            moq: this.getValue(row.getCell(45).value),
            discRate: this.getValue(row.getCell(46).value),
            price: this.getValue(row.getCell(47).value),
          },
        ],
      };

      postProductDtos.push(newProduct);
    }

    // worksheet.eachRow(async (row, rowNumber) => {

    // });

    // await this.productRepository.manager.transaction(async (tx) => {
    //   // execute queries using transactionalEntityManager
    // });
    return postProductDtos;
  }

  async confirmImport(dto: ConfirmProductDto[]): Promise<ProductDto[]> {
    const products = [];
    for (let i = 0; i < dto.length; i++) {
      const productDto = dto[i];
      if (productDto.error.length > 0) continue;

      const productEntity = dto2entity(productDto);
      productEntity.code = productDto.code;
      products.push(productEntity);
      if (productEntity.tiers)
        this.productTierRepository.save(productEntity.tiers);
    }
    this.productRepository.save(products);
    return null;
  }

  getValue(value: CellValue): any {
    if (value == null) return null;
    if (value['result'] === undefined) return value;
    return value['result'];
  }
}
