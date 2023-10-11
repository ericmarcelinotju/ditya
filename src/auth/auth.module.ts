import type { RedisClientOptions } from 'redis';
import * as redisStore from 'cache-manager-redis-store';
import { CacheModule, CacheStore, Module } from '@nestjs/common';
import { PassportModule } from '@nestjs/passport';
import { UserModule } from 'src/module/user/user.module';
import { RoleModule } from 'src/module/role/role.module';
import { AuthService } from './auth.service';
import { LocalStrategy } from './local.strategy';
import { AuthController } from './auth.controller';
import { SessionStrategy } from './session.strategy';
import { ConfigService } from '@nestjs/config';

@Module({
  imports: [
    UserModule,
    RoleModule,
    PassportModule,
    CacheModule.registerAsync<RedisClientOptions>({
      useFactory: async (configService: ConfigService) => ({
        store: redisStore as unknown as CacheStore,
        host: configService.get('CACHE_HOST'),
        port: configService.get('CACHE_PORT'),
        password: configService.get('CACHE_PASSWORD'),
        ttl: 86400,
      }),
      inject: [ConfigService],
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, LocalStrategy, SessionStrategy],
  exports: [AuthService],
})
export class AuthModule {}
