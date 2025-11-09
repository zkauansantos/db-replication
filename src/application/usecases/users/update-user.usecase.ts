import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { User } from 'src/domain/entities/user.entity';
import {
  type IUsersRepository,
  USER_REPOSITORY,
} from 'src/domain/repositories/users/users.repository';

export interface UpdateUserDto {
  name?: string;
  email?: string;
}

@Injectable()
export class UpdateUserUseCase {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: IUsersRepository,
  ) {}

  async execute(id: string, dto: UpdateUserDto): Promise<User> {
    const user = await this.userRepository.findById(id);

    if (!user) {
      throw new NotFoundException(`User with ID ${id} not found`);
    }

    user.setEmail(dto.email);
    user.setName(dto.name);

    return await this.userRepository.update(id, user);
  }
}
