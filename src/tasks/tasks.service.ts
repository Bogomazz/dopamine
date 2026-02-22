import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TaskEntity } from './entities/task.entity';
import { CreateTaskInput } from './dto/create-task.input';
import { UpdateTaskInput } from './dto/update-task.input';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(TaskEntity)
    private taskRepository: Repository<TaskEntity>,
  ) {}

  async create(createTaskInput: CreateTaskInput): Promise<TaskEntity> {
    const task = this.taskRepository.create(createTaskInput);
    const saved = await this.taskRepository.save(task);
    return this.findOne(saved.id);
  }

  async findAll(): Promise<TaskEntity[]> {
    return this.taskRepository.find({ relations: ['user'] });
  }

  async findOne(id: number): Promise<TaskEntity> {
    const task = await this.taskRepository.findOne({
      where: { id },
      relations: ['user'],
    });
    if (!task) {
      throw new NotFoundException(`Task with ID "${id}" not found`);
    }
    return task;
  }

  async update(
    id: number,
    updateTaskInput: UpdateTaskInput,
  ): Promise<TaskEntity> {
    await this.taskRepository.update(id, updateTaskInput);
    const task = await this.findOne(id);
    if (!task) {
      throw new NotFoundException(`Task with ID "${id}" not found`);
    }
    return task;
  }

  async remove(id: number): Promise<TaskEntity> {
    const task = await this.findOne(id);
    await this.taskRepository.delete(id);
    return task;
  }
}
