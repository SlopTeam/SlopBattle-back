import { Field, InputType, Int } from '@nestjs/graphql';
import { IsBoolean, IsInt, IsOptional, IsString, IsNotEmpty } from 'class-validator';

/** Admin/test only: forces or replays a draw. */
@InputType()
export class DrawOptionsInput {
  /** Replays a previous draw (same booster pool and rates). */
  @Field({ nullable: true })
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  seed?: string;

  /** Every random slot draws from this rarity only. */
  @Field(() => Int, { nullable: true })
  @IsOptional()
  @IsInt()
  rarityId?: number;

  /** These cards fill the first slots; the remaining slots are drawn. */
  @Field(() => [Int], { nullable: true })
  @IsOptional()
  @IsInt({ each: true })
  cardIds?: number[];

  /** Simulates a maxed pack (pity goal reached): no card below Chad, one banner card guaranteed. */
  @Field({ nullable: true })
  @IsOptional()
  @IsBoolean()
  maxed?: boolean;
}
