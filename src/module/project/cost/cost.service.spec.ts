import { Test, TestingModule } from '@nestjs/testing';
import { ProjectCostService } from './cost.service';

describe('ProjectCostService', () => {
  let service: ProjectCostService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ProjectCostService],
    }).compile();

    service = module.get<ProjectCostService>(ProjectCostService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
