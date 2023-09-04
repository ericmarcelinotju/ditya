import { Test, TestingModule } from '@nestjs/testing';
import { VariantCategoryService } from './category.service';

describe('VariantCategoryService', () => {
  let service: VariantCategoryService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [VariantCategoryService],
    }).compile();

    service = module.get<VariantCategoryService>(VariantCategoryService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
