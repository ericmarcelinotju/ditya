import { join } from 'path';
import {
  CacheModule,
  CacheStore,
  MiddlewareConsumer,
  Module,
  NestModule,
} from '@nestjs/common';
// import * as session from 'express-session';
// import * as passport from 'passport';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ServeStaticModule } from '@nestjs/serve-static';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HealthModule } from './health/health.module';
import { AuthModule } from './auth/auth.module';
import { IndexModule } from './module/index.module';
import { SchedulerModule } from './scheduler/index.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    ServeStaticModule.forRootAsync({
      useFactory: (configService: ConfigService) => [
        {
          rootPath: join(__dirname, '..', configService.get('MEDIA_PATH')),
          exclude: ['/api*'],
          serveRoot: '/media',
        },
      ],
      inject: [ConfigService],
    }),
    TypeOrmModule.forRootAsync({
      useFactory: (configService: ConfigService) => ({
        type: 'postgres',
        host: configService.get('DATABASE_HOST'),
        port: configService.get('DATABASE_PORT'),
        username: configService.get('DATABASE_USER'),
        password: configService.get('DATABASE_PASSWORD'),
        database: configService.get('DATABASE_NAME'),
        synchronize: true,
        autoLoadEntities: true,
        // logging: configService.get('NODE_ENV') === 'dev',
        logging: false,
      }),
      inject: [ConfigService],
    }),
    HealthModule,
    AuthModule,
    IndexModule,
    SchedulerModule,
  ],
})
export class AppModule {}
