import { User } from 'src/domain/entities/user.entity';

export interface IUsersRepository {
  create(user: Pick<User, 'name' | 'email'>): Promise<User>;
  findAll(): Promise<User[]>;
  findById(id: string): Promise<User | null>;
  update(id: string, data: Partial<User>): Promise<User>;
}

export const USER_REPOSITORY = 'USER_REPOSITORY';
