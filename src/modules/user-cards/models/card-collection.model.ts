import { ObjectType, Field, ID } from "@nestjs/graphql";
import { Card } from "../../cards/card.entity";

@ObjectType()
export class CardCollection {
    @Field(() => ID)
    userId: number;

    @Field(() => [CollectionCard])
    cards: CollectionCard[];
}

@ObjectType()
class CollectionCard {
    @Field(() => ID)
    cardId: number;

    @Field()
    quantity: number;

    @Field()
    firstObtainedAt: Date;

    @Field(() => Card)
    card: Card;
}
