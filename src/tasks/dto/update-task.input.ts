import { InputType, Field } from '@nestjs/graphql';
import { TaskStatus } from '../enums/task-status.enum';

@InputType()
export class UpdateTaskInput {
  @Field({ nullable: true })
  title?: string;

  @Field({ nullable: true })
  description?: string;

  @Field(() => TaskStatus, { nullable: true })
  status?: TaskStatus;
}
