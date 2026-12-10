import { MikroORM } from '@mikro-orm/postgresql';
import config from '../mikro.config';
import { formatReport, seedRarities } from './seed/seeders';

// Inserts the base rarities, from the most common (sortOrder 1) to the rarest.
// Safe to run several times: existing rarities are matched by name and updated.
// `npm run db:seed` runs this step and the catalog ones too.
// Usage (after `npm run build`): npm run db:seed:rarities
// In the container: node dist/scripts/seed-rarities.js

async function main(): Promise<void> {
  const orm = await MikroORM.init({ ...config, debug: false });
  try {
    console.log(formatReport('Raretés', await seedRarities(orm.em.fork())));
  } finally {
    await orm.close();
  }
}

void main();
