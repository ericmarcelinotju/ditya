import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as dayjs from 'dayjs';
import { Repository, FindOptionsWhere, MoreThan, In } from 'typeorm';
import { UserEntity } from 'src/model/user.entity';
import { UserStatisticDto, OrderStatisticDto } from 'src/dto/statistic.dto';

@Injectable()
export class StatisticService {
  constructor(
    @InjectRepository(UserEntity)
    private userRepository: Repository<UserEntity>,
  ) {}

  async getTotalUsers(): Promise<UserStatisticDto> {
    let activeTotal = 0;
    let inActiveTotal = 0;
    let transactingTotal = 0;

    // New period is 7 days
    const newPeriod = 1000 * 60 * 60 * 24 * 7;
    const oldThreshold = new Date(+new Date() - newPeriod);

    const where: any = {};
    where.role = { isCustomer: true };

    // Get all user count
    const total = await this.userRepository.count({ where });

    // Get active and inactive users count
    const allUsers = await this.userRepository.find({ where });
    for (let i = 0; i < allUsers.length; i++) {
      const user = allUsers[i];

      const orders = [];

      if (orders.length === 0) {
        inActiveTotal++;
      } else {
        activeTotal++;
      }

      for (let j = 0; j < orders.length; j++) {
        const order = orders[j];

        if (dayjs(order.createdAt).toDate() < oldThreshold) {
          transactingTotal++;
          break;
        }
      }
    }

    // Get newly registered users count
    const newTotal = await this.userRepository.count({
      where: {
        ...where,
        createdAt: MoreThan(oldThreshold),
      },
    });

    return {
      total,
      activeTotal,
      inActiveTotal,
      transactingTotal,
      newTotal,
    };
  }

  async getTotalOrders(): Promise<OrderStatisticDto> {
    // Get all transaction count
    return {
      total: 0,
      pendingTotal: 0,
      settleTotal: 0,
      failedTotal: 0,
    };
  }
}
