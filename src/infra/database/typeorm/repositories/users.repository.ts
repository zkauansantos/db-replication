import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { User as DomainUser } from 'src/domain/entities/user.entity';
import { UserMapper } from 'src/domain/mappers/user.mapper';
import { IUsersRepository } from 'src/domain/repositories/users/users.repository';

import { User as PersistenceUser } from '../entities/user.entity';

@Injectable()
export class UsersRepository implements IUsersRepository {
  constructor(
    @InjectRepository(PersistenceUser)
    private readonly userRepository: Repository<PersistenceUser>,
    @InjectRepository(PersistenceUser, 'replica1')
    private readonly userReplicaRepository1: Repository<PersistenceUser>,
    @InjectRepository(PersistenceUser, 'replica2')
    private readonly userReplicaRepository2: Repository<PersistenceUser>,
    @InjectRepository(PersistenceUser, 'replica3')
    private readonly userReplicaRepository3: Repository<PersistenceUser>,
  ) {}

  async create(user: PersistenceUser): Promise<DomainUser> {
    const userEntity = this.userRepository.create(user);

    const savedUser = await this.userRepository.save(userEntity);

    return UserMapper.toDomain(savedUser);
  }

  async findById(id: string): Promise<DomainUser | null> {
    const replica = this.getReadReplic();

    const user = await replica.findOne({ where: { id } });

    if (!user) return null;

    return UserMapper.toDomain(user);
  }

  async findAll(): Promise<DomainUser[]> {
    const replic = this.getReadReplic();

    const users = await replic.find();

    return users.map((u) => UserMapper.toDomain(u));
  }

  async update(id: string, data: Partial<DomainUser>): Promise<DomainUser> {
    const updated = await this.userRepository.save({ id, ...data });

    return UserMapper.toDomain(updated);
  }

  async delete(id: string): Promise<void> {
    await this.userRepository.delete(id);
  }

  // Load balancer simples round-robin
  private replicaIndex = 0;

  private getReadReplic() {
    const replicas = [
      this.userReplicaRepository1,
      this.userReplicaRepository2,
      this.userReplicaRepository3,
    ];

    const replica = replicas[this.replicaIndex];

    this.replicaIndex = (this.replicaIndex + 1) % replicas.length;

    return replica;
  }
}
