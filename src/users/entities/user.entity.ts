import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  OneToMany,
} from 'typeorm';
import { ObjectType, Field, Int } from '@nestjs/graphql';
import type { TaskEntity } from '../../tasks/entities/task.entity';

@Entity('user')
@ObjectType()
export class UserEntity {
  @PrimaryGeneratedColumn()
  @Field(() => Int)
  id: number;

  @Column()
  @Field()
  name: string;

  @Column({ unique: true })
  @Field()
  email: string;

  @Column({ name: 'profile_photo_url', nullable: true })
  @Field({ nullable: true })
  profilePhotoUrl?: string;

  @Column({ type: 'int', default: 0 })
  @Field(() => Int)
  exp: number;

  @CreateDateColumn()
  @Field()
  createdAt: Date;

  @UpdateDateColumn()
  @Field()
  updatedAt: Date;

  @OneToMany('TaskEntity', 'user')
  tasks: Promise<TaskEntity[]>;
}
