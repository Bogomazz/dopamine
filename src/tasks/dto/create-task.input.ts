import { InputType, Field } from '@nestjs/graphql';
import { TaskStatus } from '../enums/task-status.enum';

@InputType()
export class CreateTaskInput {
  @Field()
  title: string;

  @Field({ nullable: true })
  description?: string;

  @Field(() => TaskStatus, { nullable: true, defaultValue: TaskStatus.TODO })
  status?: TaskStatus;
}
