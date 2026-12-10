import { Migration } from '@mikro-orm/migrations';

export class Migration20261210095016_PityAndBoosterPityThreshold extends Migration {

  override name = 'Migration20261210095016_PityAndBoosterPityThreshold';

  override up(): void | Promise<void> {
    this.addSql(`create table "user_booster_pity" ("id" serial primary key, "created_at" timestamptz not null, "updated_at" timestamptz not null, "user_id" int not null, "booster_id" int not null, "packs_since_banner" int not null default 0);`);
    this.addSql(`alter table "user_booster_pity" add constraint "user_booster_pity_user_id_booster_id_unique" unique ("user_id", "booster_id");`);

    this.addSql(`alter table "booster" add "pity_threshold" int null;`);

    this.addSql(`alter table "user_booster_pity" add constraint "user_booster_pity_user_id_foreign" foreign key ("user_id") references "user" ("id") on delete cascade;`);
    this.addSql(`alter table "user_booster_pity" add constraint "user_booster_pity_booster_id_foreign" foreign key ("booster_id") references "booster" ("id") on delete cascade;`);
  }

  override down(): void | Promise<void> {
    this.addSql(`drop table if exists "user_booster_pity" cascade;`);

    this.addSql(`alter table "booster" drop column "pity_threshold";`);

  }

}
