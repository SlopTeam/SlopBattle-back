import { Field, ID, Int, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class BoosterPity {
  @Field(() => ID)
  boosterId!: number;

  /** Packs opened since the last maxed pack; the next pack is maxed once it reaches the booster's pityGoal. */
  @Field(() => Int)
  packsOpened!: number;
}
