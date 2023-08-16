import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional } from 'class-validator';
import { Between, In, IsNull, Like, Not } from 'typeorm';

export class BaseDto {}

export class PagingRequest extends BaseDto {
  @IsOptional()
  page?: number;

  @IsOptional()
  limit?: number;

  @IsOptional()
  sort?: string;

  @IsOptional()
  search?: string;

  @IsOptional()
  searches?: string[];

  @IsOptional() filter?: string;
  @IsOptional() filters?: string[];
  @IsOptional() filtersEx?: string[];
  @IsOptional() dateRange?: Date[];
  @IsOptional() isShowDeleted?: boolean;
}

export class PagingResponse<T> extends BaseDto {
  @IsNotEmpty() data: Array<T>;
  @IsNotEmpty() totalItem: number;
  @IsNotEmpty() totalPage: number;
  @IsNotEmpty() currentPage: number;
}

export class PagingRequestCondition {
  where: any;
  orderField: string;
  orderSort: 'ASC' | 'DESC';
  offset: number;
  limit: number;
  page: number;
}

export const dto2entity = (dto, entity) => {
  for (const key of Object.keys(dto)) {
    if (dto[key]) {
      entity[key] = dto[key];
    }
  }
  return entity;
};

export const getConditionsFromPagingRequest = (
  dto: PagingRequest,
): PagingRequestCondition => {
  let page = 0;
  if (dto.page != null && dto.page > 0) {
    page = dto.page;
  }
  let limit = 0;
  if (dto.limit) {
    limit = dto.limit;
  }
  let orderField = 'createdAt';
  let orderSort: 'ASC' | 'DESC';

  if (dto.sort) {
    const [field, order] = dto.sort.split(':');
    orderField = field;
    if (order.toLowerCase() === 'asc') {
      orderSort = 'ASC';
    } else if (order.toLowerCase() === 'desc') {
      orderSort = 'DESC';
    }
  }

  const offset = (page - 1) * limit;
  const whereOr = [];
  let where: any = {};

  if (dto.search) {
    const [field, text] = dto.search.split(':');
    where = {
      ...where,
      [field]: Like('%' + text + '%'),
    };
  }

  if (dto.searches && dto.searches.length != 0) {
    for (let i = 0; i < dto.searches.length; i++) {
      const search = dto.searches[i];
      const [field, text] = search.split(':');
      where = {
        ...where,
        [field]: Like('%' + text + '%'),
      };
    }
  }

  if (dto.filter) {
    const [field, text] = dto.filter.split(':');
    if (text === 'true' || text === 'false') {
      where = {
        ...where,
        [field]: text === 'true',
      };
    } else {
      where = {
        ...where,
        [field]: text,
      };
    }
  }

  if (dto.filters && dto.filters.length != 0) {
    let filters = dto.filters.reduce((acc, filter) => {
      const [field, text, op] = filter.split(':');
      if (acc[field] == null || acc[field] == undefined) {
        acc[field] = { field: field, texts: [], op: 'AND' };
      }
      acc[field].texts.push(text);
      if (op) acc[field].op = op;
      return acc;
    }, []);
    filters = Object.values(filters);

    for (let i = 0; i < filters.length; i++) {
      const filter = filters[i];
      const inValues = filter.texts;
      const isNullIndex = inValues.indexOf(null);
      if (isNullIndex !== -1) {
        if (filter.op && filter.op.toUpperCase() == 'OR') {
          whereOr.push({ [filter.field]: IsNull() });
        } else {
          where = { ...where, [filter.field]: IsNull() };
        }
        inValues.splice(isNullIndex, 1);
      }
      if (inValues.length != 0) {
        if (filter.op && filter.op.toUpperCase() == 'OR') {
          whereOr.push({ [filter.field]: In(inValues) });
        } else {
          where = { ...where, [filter.field]: In(inValues) };
        }
      }
    }
  }

  if (dto.filtersEx && dto.filtersEx.length != 0) {
    for (let i = 0; i < dto.filtersEx.length; i++) {
      const filterEx = dto.filtersEx[i];
      const [field, text, op] = filterEx.split(':');
      if (text != null) {
        if (op && op.toUpperCase() == 'OR') {
          whereOr.push({ [field]: Not(text) });
        } else {
          where = { ...where, [field]: Not(text) };
        }
      } else {
        if (op && op.toUpperCase() == 'OR') {
          whereOr.push({ [field]: Not(IsNull) });
        } else {
          where = { ...where, [field]: Not(IsNull) };
        }
      }
    }
  }

  if (dto.dateRange) {
    where = {
      ...where,
      createdAt: Between(dto.dateRange[0], dto.dateRange[1]),
    };
  }

  if (whereOr.length != 0) {
    where = [where].concat(whereOr);
  }
  return { where, orderField, orderSort, offset, limit, page };
};
