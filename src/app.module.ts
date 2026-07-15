import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { APP_GUARD, APP_INTERCEPTOR } from '@nestjs/core';
import { AuthModule } from './auth/auth.module';
import { ClientsModule } from './clients/clients.module';
import { JwtAuthGuard } from './common/guards/jwt-auth.guard';
import { HttpLoggingInterceptor } from './common/interceptors/http-logging.interceptor';
import { LoggerModule } from './common/logger/logger.module';
import configuration from './config/configuration';
import { EmbolModule } from './embol/embol.module';
import { EmbonorModule } from './embonor/embonor.module';
import { PolpaicoModule } from './polpaico/polpaico.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [configuration],
      envFilePath: ['.env'],
    }),
    LoggerModule,
    AuthModule,
    ClientsModule,
    EmbonorModule,
    EmbolModule,
    PolpaicoModule,
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: JwtAuthGuard,
    },
    {
      provide: APP_INTERCEPTOR,
      useClass: HttpLoggingInterceptor,
    },
  ],
})
export class AppModule {}
