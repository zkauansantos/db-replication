import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { UsersController } from 'src/application/controllers/users/users.controller';
import { CreateUserUseCase } from 'src/application/usecases/users/create-user.usecase';
import { GetAllUsersUseCase } from 'src/application/usecases/users/get-all-users.usecase';
import { GetUserByIdUseCase } from 'src/application/usecases/users/get-user-by-id.usecase';
import { UpdateUserUseCase } from 'src/application/usecases/users/update-user.usecase';
import { USER_REPOSITORY } from 'src/domain/repositories/users/users.repository';
import { User } from 'src/infra/database/typeorm/entities/user.entity';
import { UsersRepository } from 'src/infra/database/typeorm/repositories/users.repository';

@Module({
  imports: [
    TypeOrmModule.forFeature([User]),
    TypeOrmModule.forFeature([User], 'replica1'),
    TypeOrmModule.forFeature([User], 'replica2'),
    TypeOrmModule.forFeature([User], 'replica3'),
  ],
  controllers: [UsersController],
  providers: [
    {
      provide: USER_REPOSITORY,
      useClass: UsersRepository,
    },
    CreateUserUseCase,
    GetUserByIdUseCase,
    GetAllUsersUseCase,
    UpdateUserUseCase,
  ],
  exports: [
    CreateUserUseCase,
    GetUserByIdUseCase,
    GetAllUsersUseCase,
    UpdateUserUseCase,
  ],
})
export class UsersModule {}
