import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { MulterModule } from '@nestjs/platform-express';
import { TypeOrmModule } from '@nestjs/typeorm';
import { join } from 'path';
import { RoleEntity } from 'src/model/role.entity';
import { UserEntity } from 'src/model/user.entity';
import { UserController } from './user.controller';
import { UserService } from './user.service';
import { PermissionEntity } from 'src/model/permission.entity';
import { DivisionEntity } from 'src/model/division.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      UserEntity,
      RoleEntity,
      DivisionEntity,
      PermissionEntity,
    ]),
    MulterModule.registerAsync({
      useFactory: async (configService: ConfigService) => ({
        dest: join(configService.get('MEDIA_PATH'), 'user'),
      }),
      inject: [ConfigService],
    }),
  ],
  controllers: [UserController],
  providers: [UserService],
  exports: [UserService],
})
export class UserModule {}
