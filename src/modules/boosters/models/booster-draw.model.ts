import { Field, ObjectType } from '@nestjs/graphql';
import { Card } from '../../cards/card.entity';

@ObjectType()
export class BoosterDraw {
  /** Draw id: replaying `drawBooster` with it reproduces the same cards. */
  @Field()
  seed!: string;

  @Field(() => [Card])
  cards!: Card[];
}
