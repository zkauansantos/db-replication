import { ConfigService } from '@nestjs/config';
import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { User } from 'src/infra/database/typeorm/entities/user.entity';

export const getDatabaseConfig = (
  configService: ConfigService,
): TypeOrmModuleOptions => ({
  type: 'postgres',
  host: configService.get<string>('DB_MASTER_HOST', 'localhost'),
  port: configService.get<number>('DB_MASTER_PORT', 5432),
  username: configService.get<string>('DB_MASTER_USER', 'admin'),
  password: configService.get<string>('DB_MASTER_PASSWORD', 'admin123'),
  database: configService.get<string>('DB_MASTER_DATABASE', 'masterdb'),
  entities: [User],
  synchronize: true, // Apenas para desenvolvimento
  logging: true,
});

export const getReplicasConfig = (
  configService: ConfigService,
): TypeOrmModuleOptions[] => [
  {
    name: 'replica1',
    type: 'postgres',
    host: configService.get<string>('DB_REPLICA_1_HOST', 'localhost'),
    port: configService.get<number>('DB_REPLICA_1_PORT', 5433),
    username: configService.get<string>('DB_MASTER_USER', 'admin'),
    password: configService.get<string>('DB_MASTER_PASSWORD', 'admin123'),
    database: configService.get<string>('DB_MASTER_DATABASE', 'masterdb'),
    entities: [User],
    synchronize: false,
    logging: true,
  },
  {
    name: 'replica2',
    type: 'postgres',
    host: configService.get<string>('DB_REPLICA_2_HOST', 'localhost'),
    port: configService.get<number>('DB_REPLICA_2_PORT', 5434),
    username: configService.get<string>('DB_MASTER_USER', 'admin'),
    password: configService.get<string>('DB_MASTER_PASSWORD', 'admin123'),
    database: configService.get<string>('DB_MASTER_DATABASE', 'masterdb'),
    entities: [User],
    synchronize: false,
    logging: true,
  },
  {
    name: 'replica3',
    type: 'postgres',
    host: configService.get<string>('DB_REPLICA_3_HOST', 'localhost'),
    port: configService.get<number>('DB_REPLICA_3_PORT', 5435),
    username: configService.get<string>('DB_MASTER_USER', 'admin'),
    password: configService.get<string>('DB_MASTER_PASSWORD', 'admin123'),
    database: configService.get<string>('DB_MASTER_DATABASE', 'masterdb'),
    entities: [User],
    synchronize: false,
    logging: true,
  },
];
