import { Resolver, Query, Mutation, Args, ID } from '@nestjs/graphql';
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
    const task = await this.tasksService.create(createTaskInput);
    return this.toEntity(task);
  }

  @Query(() => [TaskEntity], { name: 'tasks' })
  async findAll(): Promise<TaskEntity[]> {
    const tasks = await this.tasksService.findAll();
    return tasks.map((task) => this.toEntity(task));
  }

  @Query(() => TaskEntity, { name: 'task' })
  async findOne(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<TaskEntity> {
    const task = await this.tasksService.findOne(id);
    return this.toEntity(task);
  }

  @Mutation(() => TaskEntity)
  async updateTask(
    @Args('id', { type: () => ID }) id: string,
    @Args('updateTaskInput') updateTaskInput: UpdateTaskInput,
  ): Promise<TaskEntity> {
    const task = await this.tasksService.update(id, updateTaskInput);
    return this.toEntity(task);
  }

  @Mutation(() => TaskEntity)
  async removeTask(
    @Args('id', { type: () => ID }) id: string,
  ): Promise<TaskEntity> {
    const task = await this.tasksService.remove(id);
    return this.toEntity(task);
  }

  private toEntity(task: any): TaskEntity {
    return {
      id: task._id.toString(),
      title: task.title,
      description: task.description,
      status: task.status,
      createdAt: task.createdAt,
      updatedAt: task.updatedAt,
    };
  }
}
