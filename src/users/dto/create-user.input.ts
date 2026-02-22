import { InputType, Field, Int } from '@nestjs/graphql';

@InputType()
export class CreateUserInput {
  @Field()
  name: string;

  @Field()
  email: string;

  @Field({ nullable: true })
  profilePhotoUrl?: string;

  @Field(() => Int, { defaultValue: 0 })
  exp: number;
}
