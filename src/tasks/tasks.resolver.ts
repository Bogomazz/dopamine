import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { TasksService } from './tasks.service';
import { TaskEntity } from './entities/task.entity';
import { CreateTaskInput } from './dto/create-task.input';
import { UpdateTaskInput } from './dto/update-task.input';

@Resolver(() => TaskEntity)
export class TasksResolver {
  constructor(private readonly tasksService: TasksService) {}

  @Mutation(() => TaskEntity)
  async createTask(
    @Args('createTaskInput') createTaskInput: CreateTaskInput,
  ): Promise<TaskEntity> {
    return this.tasksService.create(createTaskInput);
  }

  @Query(() => [TaskEntity], { name: 'tasks' })
  async findAll(): Promise<TaskEntity[]> {
    return this.tasksService.findAll();
  }

  @Query(() => TaskEntity, { name: 'task' })
  async findOne(
    @Args('id', { type: () => Int }) id: number,
  ): Promise<TaskEntity> {
    return this.tasksService.findOne(id);
  }

  @Mutation(() => TaskEntity)
  async updateTask(
    @Args('id', { type: () => Int }) id: number,
    @Args('updateTaskInput') updateTaskInput: UpdateTaskInput,
  ): Promise<TaskEntity> {
    return this.tasksService.update(id, updateTaskInput);
  }

  @Mutation(() => TaskEntity)
  async removeTask(
    @Args('id', { type: () => Int }) id: number,
  ): Promise<TaskEntity> {
    return this.tasksService.remove(id);
  }
}
