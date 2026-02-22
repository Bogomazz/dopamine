import { InputType, Field, Int } from '@nestjs/graphql';

@InputType()
export class UpdateUserInput {
  @Field({ nullable: true })
  name?: string;

  @Field({ nullable: true })
  email?: string;

  @Field({ nullable: true })
  profilePhotoUrl?: string;

  @Field(() => Int, { nullable: true })
  exp?: number;
}
