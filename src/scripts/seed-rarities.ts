import { MikroORM } from '@mikro-orm/postgresql';
import config from '../mikro.config';
import { RarityEntity } from '../modules/rarity/rarity.entity';

// Inserts the base rarities, from the most common (sortOrder 1) to the rarest.
// Safe to run several times: existing rarities are matched by name and updated.
// Usage (after `npm run build`): npm run db:seed
// In the container: node dist/scripts/seed-rarities.js

const RARITIES = [
  { name: 'Mid', sortOrder: 1 },
  { name: 'Based', sortOrder: 2 },
  { name: 'Sigma', sortOrder: 3 },
  { name: 'Chad', sortOrder: 4 },
  { name: 'Ascended', sortOrder: 5 },
  { name: 'Goated', sortOrder: 6 },
];

async function main(): Promise<void> {
  const orm = await MikroORM.init({ ...config, debug: false });
  try {
    const em = orm.em.fork();
    let created = 0;
    let updated = 0;
    for (const { name, sortOrder } of RARITIES) {
      // rarity.name has no unique constraint: handle duplicates instead of crashing.
      const existing = await em.find(RarityEntity, { name });
      if (existing.length === 0) {
        em.create(RarityEntity, { name, sortOrder });
        created++;
        continue;
      }
      for (const rarity of existing) {
        if (rarity.sortOrder !== sortOrder) {
          rarity.sortOrder = sortOrder;
          updated++;
        }
      }
    }
    await em.flush();
    console.log(`Raretés : ${created} créée(s), ${updated} mise(s) à jour.`);
  } finally {
    await orm.close();
  }
}

void main();
