import { Inject, Injectable } from '@nestjs/common';
import { User } from 'src/domain/entities/user.entity';
import {
  USER_REPOSITORY,
  type IUsersRepository,
} from 'src/domain/repositories/users/users.repository';

export interface CreateUserDto {
  name: string;
  email: string;
}

@Injectable()
export class CreateUserUseCase {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUsersRepository,
  ) {}

  async execute(dto: CreateUserDto): Promise<User> {
    return await this.userRepository.create({
      name: dto.name,
      email: dto.email,
    });
  }
}
