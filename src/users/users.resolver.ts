import { Resolver, Query, Mutation, Args, Int, ResolveField, Parent } from '@nestjs/graphql';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { UsersService } from './users.service';
import { UserEntity } from './entities/user.entity';
import { TaskEntity } from '../tasks/entities/task.entity';
import { CreateUserInput } from './dto/create-user.input';
import { UpdateUserInput } from './dto/update-user.input';

@Resolver(() => UserEntity)
export class UsersResolver {
  constructor(
    private readonly usersService: UsersService,
    @InjectRepository(TaskEntity)
    private taskRepository: Repository<TaskEntity>,
  ) {}

  @Mutation(() => UserEntity)
  async createUser(
    @Args('createUserInput') createUserInput: CreateUserInput,
  ): Promise<UserEntity> {
    return this.usersService.create(createUserInput);
  }

  @Query(() => [UserEntity], { name: 'users' })
  async findAll(): Promise<UserEntity[]> {
    return this.usersService.findAll();
  }

  @Query(() => UserEntity, { name: 'user' })
  async findOne(
    @Args('id', { type: () => Int }) id: number,
  ): Promise<UserEntity> {
    return this.usersService.findOne(id);
  }

  @Mutation(() => UserEntity)
  async updateUser(
    @Args('id', { type: () => Int }) id: number,
    @Args('updateUserInput') updateUserInput: UpdateUserInput,
  ): Promise<UserEntity> {
    return this.usersService.update(id, updateUserInput);
  }

  @Mutation(() => UserEntity)
  async removeUser(
    @Args('id', { type: () => Int }) id: number,
  ): Promise<UserEntity> {
    return this.usersService.remove(id);
  }

  @ResolveField(() => [TaskEntity], { name: 'tasks' })
  async tasks(@Parent() user: UserEntity): Promise<TaskEntity[]> {
    return this.taskRepository.find({ where: { userId: user.id } });
  }
}
