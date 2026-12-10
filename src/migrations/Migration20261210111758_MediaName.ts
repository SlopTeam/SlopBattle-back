import { Migration } from '@mikro-orm/migrations';

export class Migration20261210111758_MediaName extends Migration {

  override name = 'Migration20261210111758_MediaName';

  override up(): void | Promise<void> {
    this.addSql(`alter table "media" add "name" varchar(255) null;`);
  }

  override down(): void | Promise<void> {
    this.addSql(`alter table "media" drop column "name";`);
  }

}
