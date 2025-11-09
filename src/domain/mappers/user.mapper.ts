import { User as DomainUser } from 'src/domain/entities/user.entity';
import { User as PersistenceUser } from 'src/infra/database/typeorm/entities/user.entity';

export class UserMapper {
  static toDomain(user: PersistenceUser): DomainUser {
    return new DomainUser({
      id: user.id,
      email: user.email,
      name: user.name,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    });
  }

  static toPersistence(user: DomainUser): PersistenceUser {
    const entity = new PersistenceUser();
    entity.id = user.id;
    entity.name = user.name;
    entity.email = user.email;
    entity.updatedAt = user.updatedAt; // 👈 ADICIONADO
    entity.createdAt = user.createdAt; // importante manter o createdAt também
    return entity;
  }
}
