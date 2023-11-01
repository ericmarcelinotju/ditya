import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NotificationController } from './notification.controller';
import { NotificationService } from './notification.service';
import { NotificationEntity } from 'src/model/notification.entity';
import { DivisionEntity } from 'src/model/division.entity';
import { UserEntity } from 'src/model/user.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([NotificationEntity, DivisionEntity, UserEntity]),
  ],
  controllers: [NotificationController],
  providers: [NotificationService],
  exports: [NotificationService],
})
export class NotificationModule {}
