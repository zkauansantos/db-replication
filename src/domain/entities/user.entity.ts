import { randomUUID } from 'crypto';

export class User {
  public readonly id: string;
  public readonly createdAt: Date;
  public updatedAt: Date | null;
  public name: string;
  public email: string;

  constructor({
    id,
    name,
    email,
    createdAt,
    updatedAt,
  }: {
    id?: string;
    name: string;
    email: string;
    updatedAt: Date | null;
    createdAt?: Date;
  }) {
    this.id = id ?? randomUUID();
    this.name = name;
    this.email = email;
    this.createdAt = createdAt ?? new Date();
    this.updatedAt = updatedAt ?? null;

    if (!this.isValidEmail(this.email)) {
      throw new Error('Invalid email format');
    }
  }

  private isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  public setName(name?: string) {
    if (name && name !== this.name) {
      this.name = name;
      this.updatedAt = new Date();
    }
  }

  public setEmail(email?: string) {
    if (email && email !== this.email) {
      if (!this.isValidEmail(email)) {
        throw new Error('Invalid email format');
      }

      this.email = email;
      this.updatedAt = new Date();
    }
  }
}
