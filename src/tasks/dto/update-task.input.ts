import { InputType, Field, Int } from '@nestjs/graphql';
import { TaskStatus } from '../enums/task-status.enum';

@InputType()
export class UpdateTaskInput {
  @Field({ nullable: true })
  title?: string;

  @Field({ nullable: true })
  description?: string;

  @Field(() => TaskStatus, { nullable: true })
  status?: TaskStatus;

  @Field(() => Int, { nullable: true })
  score?: number;

  @Field(() => Int, { nullable: true })
  userId?: number;
}
