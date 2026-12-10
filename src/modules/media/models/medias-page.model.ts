import { Field, Int, ObjectType, registerEnumType } from '@nestjs/graphql';
import { Media } from '../media.entity';

export enum MediaSort {
  NEWEST = 'NEWEST',
  OLDEST = 'OLDEST',
}

registerEnumType(MediaSort, { name: 'MediaSort' });

@ObjectType()
export class MediasPage {
  @Field(() => [Media])
  items!: Media[];

  @Field(() => Int, { description: 'Images matching the filter, all pages' })
  total!: number;

  @Field(() => Int, { description: '1-based' })
  page!: number;

  @Field(() => Int)
  pageSize!: number;

  @Field(() => Int, { description: 'At least 1, even when there is no image' })
  pageCount!: number;
}
