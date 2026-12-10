import { Entity, ManyToOne, Property, Unique } from '@mikro-orm/decorators/legacy';
import { BaseEntity } from '../../base.entity';
import { BoosterEntity } from './booster.entity';
import { User } from '../../user/entities/user.entity';
import type { Opt } from '@mikro-orm/core';

/** Packs of this booster the player opened since their last maxed pack, compared to booster.pityGoal. */
@Entity({ tableName: 'user_booster_pity' })
@Unique({ properties: ['user', 'booster'] })
export class UserBoosterPityEntity extends BaseEntity {
  @ManyToOne({ entity: () => User, fieldName: 'user_id', deleteRule: 'cascade' })
  user!: User;

  @ManyToOne({ entity: () => BoosterEntity, fieldName: 'booster_id', deleteRule: 'cascade' })
  booster!: BoosterEntity;

  @Property({ type: 'number', default: 0 })
  packsOpened: Opt<number> = 0;
}
