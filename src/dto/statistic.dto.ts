import { Exclude, Expose } from 'class-transformer';
import { BaseDto } from 'src/utils/dto';

@Exclude()
export class UserStatisticDto extends BaseDto {
  @Expose() total: number;

  @Expose() activeTotal: number;
  @Expose() inActiveTotal: number;

  @Expose() newTotal: number;
  @Expose() transactingTotal: number;
}

@Exclude()
export class OrderStatisticDto extends BaseDto {
  @Expose() total: number;

  @Expose() pendingTotal: number;
  @Expose() settleTotal: number;
  @Expose() failedTotal: number;
}
