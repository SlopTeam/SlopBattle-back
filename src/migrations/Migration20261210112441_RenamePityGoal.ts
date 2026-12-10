import { Migration } from '@mikro-orm/migrations';

export class Migration20261210112441_RenamePityGoal extends Migration {

  override name = 'Migration20261210112441_RenamePityGoal';

  override up(): void | Promise<void> {
    this.addSql(`alter table "booster" rename column "pity_threshold" to "pity_goal";`);

    this.addSql(`alter table "user_booster_pity" rename column "packs_since_banner" to "packs_opened";`);
  }

  override down(): void | Promise<void> {
    this.addSql(`alter table "booster" rename column "pity_goal" to "pity_threshold";`);

    this.addSql(`alter table "user_booster_pity" rename column "packs_opened" to "packs_since_banner";`);
  }

}
