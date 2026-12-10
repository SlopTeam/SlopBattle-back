import { MikroORM } from '@mikro-orm/postgresql';
import config from '../mikro.config';
import {
  formatReport,
  seedBooster,
  seedCards,
  seedCategories,
  seedRarities,
  seedTypes,
} from './seed/seeders';

// Prepares a fresh database: rarities, categories, types, cards and a playable booster.
// Safe to run several times: entities are matched by name or title, never deleted.
// Usage (after `npm run build`): npm run db:seed
// In the container: node dist/scripts/seed.js

async function main(): Promise<void> {
  const orm = await MikroORM.init({ ...config, debug: false });
  try {
    const em = orm.em.fork();
    console.log(formatReport('Raretés', await seedRarities(em)));
    console.log(formatReport('Catégories', await seedCategories(em)));
    console.log(formatReport('Types', await seedTypes(em)));
    console.log(formatReport('Cartes', await seedCards(em)));
    console.log(formatReport('Booster Starter', await seedBooster(em)));
  } finally {
    await orm.close();
  }
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
