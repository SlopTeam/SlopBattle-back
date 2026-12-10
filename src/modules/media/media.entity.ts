import { Field, Int, ObjectType } from '@nestjs/graphql';
import { Collection, type Opt } from '@mikro-orm/core';
import {
  Entity,
  Formula,
  OneToMany,
  Property,
} from '@mikro-orm/decorators/legacy';
import { BaseEntity } from '../base.entity';
import { Card } from '../cards/card.entity';

/** An uploaded file, stored in UPLOAD_DIR and served under /media/<key>. */
@ObjectType()
@Entity({ tableName: 'media' })
export class Media extends BaseEntity {
  /** File name in UPLOAD_DIR (`<uuid>.<ext>`). The URL is built from it, never stored. */
  @Property({ type: 'string', unique: true })
  key!: string;

  @Field(() => String, {
    nullable: true,
    description:
      'Original file name, shown and searched in the back-office; null for images uploaded before it was kept',
  })
  @Property({ type: 'string', nullable: true })
  name?: string | null;

  @Field()
  @Property({ type: 'string' })
  mimeType!: string;

  @Field(() => Int, { description: 'Size in bytes' })
  @Property({ type: 'number' })
  size!: number;

  /** Cards showing this image; only used to filter media, not exposed. */
  @OneToMany(() => Card, (card) => card.media)
  cards = new Collection<Card>(this);

  // computed in the same SELECT as the media, so listing N images costs one query, not N + 1
  @Field(() => Int, { description: 'Number of cards using this image' })
  @Formula(
    (cols) =>
      `(select count(*)::int from "card" as "used_by" where "used_by"."media_id" = ${cols.id})`,
  )
  cardCount: Opt<number> = 0;
}
