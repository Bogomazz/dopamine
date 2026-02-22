import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { ObjectType, Field, Int } from '@nestjs/graphql';
import { TaskStatus } from '../enums/task-status.enum';
import { UserEntity } from '../../users/entities/user.entity';

@Entity('task')
@ObjectType()
export class TaskEntity {
  @PrimaryGeneratedColumn()
  @Field(() => Int)
  id: number;

  @Column()
  @Field()
  title: string;

  @Column({ nullable: true })
  @Field({ nullable: true })
  description?: string;

  @Column({ type: 'varchar', enum: TaskStatus, default: TaskStatus.TODO })
  @Field(() => TaskStatus)
  status: TaskStatus;

  @Column({ type: 'int', default: 0 })
  @Field(() => Int)
  score: number;

  @CreateDateColumn()
  @Field()
  createdAt: Date;

  @UpdateDateColumn()
  @Field()
  updatedAt: Date;

  @Column({ name: 'user_id' })
  userId: number;

  @ManyToOne(() => UserEntity, (user) => user.tasks)
  @JoinColumn({ name: 'user_id' })
  @Field(() => UserEntity)
  user: UserEntity;
}
