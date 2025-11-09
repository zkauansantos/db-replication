import { Body, Controller, Get, Param, Post, Put } from '@nestjs/common';

import { CreateUserUseCase } from 'src/application/usecases/users/create-user.usecase';
import { GetAllUsersUseCase } from 'src/application/usecases/users/get-all-users.usecase';
import { GetUserByIdUseCase } from 'src/application/usecases/users/get-user-by-id.usecase';
import { UpdateUserUseCase } from 'src/application/usecases/users/update-user.usecase';
import { CreateUserDto } from './dtos/create-user.dto';
import { UpdateUserDto } from './dtos/update-user.dto';

@Controller('users')
export class UsersController {
  constructor(
    private readonly createUserUseCase: CreateUserUseCase,
    private readonly getUserByIdUseCase: GetUserByIdUseCase,
    private readonly getAllUsersUseCase: GetAllUsersUseCase,
    private readonly updateUserUseCase: UpdateUserUseCase,
  ) {}

  @Post()
  async create(@Body() dto: CreateUserDto) {
    return await this.createUserUseCase.execute({
      email: dto.email,
      name: dto.name,
    });
  }

  @Get()
  async findAll() {
    return await this.getAllUsersUseCase.execute();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return await this.getUserByIdUseCase.execute(id);
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() updateUserDto: UpdateUserDto) {
    return await this.updateUserUseCase.execute(id, updateUserDto);
  }
}
