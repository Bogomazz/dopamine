import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UserEntity } from './entities/user.entity';
import { CreateUserInput } from './dto/create-user.input';
import { UpdateUserInput } from './dto/update-user.input';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(UserEntity)
    private userRepository: Repository<UserEntity>,
  ) {}

  async create(createUserInput: CreateUserInput): Promise<UserEntity> {
    const existing = await this.userRepository.findOne({
      where: { email: createUserInput.email },
    });
    if (existing) {
      throw new ConflictException(`User with email "${createUserInput.email}" already exists`);
    }
    const user = this.userRepository.create(createUserInput);
    return this.userRepository.save(user);
  }

  async findAll(): Promise<UserEntity[]> {
    return this.userRepository.find({
      relations: ['tasks'],
    });
  }

  async findOne(id: number): Promise<UserEntity> {
    const user = await this.userRepository.findOne({
      where: { id },
      relations: ['tasks'],
    });
    if (!user) {
      throw new NotFoundException(`User with ID "${id}" not found`);
    }
    return user;
  }

  async findByEmail(email: string): Promise<UserEntity | null> {
    return this.userRepository.findOne({ where: { email } });
  }

  async update(id: number, updateUserInput: UpdateUserInput): Promise<UserEntity> {
    if (updateUserInput.email) {
      const existing = await this.userRepository.findOne({
        where: { email: updateUserInput.email },
      });
      if (existing && existing.id !== id) {
        throw new ConflictException(
          `User with email "${updateUserInput.email}" already exists`,
        );
      }
    }
    await this.userRepository.update(id, updateUserInput);
    return this.findOne(id);
  }

  async remove(id: number): Promise<UserEntity> {
    const user = await this.findOne(id);
    await this.userRepository.delete(id);
    return user;
  }
}
