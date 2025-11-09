import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './application/controllers/users/users.module';
import { getDatabaseConfig, getReplicsConfig } from './config/database.config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) =>
        getDatabaseConfig(configService),
    }),

    ...getReplicsConfig(new ConfigService()).map((replica) =>
      TypeOrmModule.forRootAsync({
        name: replica.name,
        imports: [ConfigModule],
        inject: [ConfigService],
        useFactory: (configService: ConfigService) =>
          getDatabaseConfig(configService),
      }),
    ),
    UsersModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
