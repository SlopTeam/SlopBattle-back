import { MikroORM } from '@mikro-orm/postgresql';
import config from '../mikro.config';
import { Card } from '../modules/cards/card.entity';
import { hashPassword } from '../modules/auth/password';
import { UserCardsEntity } from '../modules/user-cards/entities/user-cards.entity';
import { User } from '../modules/user/entities/user.entity';
import {
  DEMO_COINS,
  DEMO_COLLECTION,
  DEMO_EMAIL,
  assertDemoSeedAllowed,
  readDemoPassword,
} from './seed/demo-data';

// Creates a test player (email + password only) with coins and a small collection.
// Refused in production. The password comes from DEMO_USER_PASSWORD.
// Usage (after `npm run build` and `npm run db:seed`): npm run db:seed:demo

async function main(): Promise<void> {
  assertDemoSeedAllowed();
  const password = readDemoPassword();

  const orm = await MikroORM.init({ ...config, debug: false });
  try {
    const em = orm.em.fork();
    let user = await em.findOne(User, { email: DEMO_EMAIL });
    const isNew = !user;
    if (!user) {
      user = em.create(User, {
        email: DEMO_EMAIL,
        passwordHash: await hashPassword(password),
        coins: DEMO_COINS,
      });
    }

    let created = 0;
    let updated = 0;
    let ignored = 0;
    for (const { title, quantity } of DEMO_COLLECTION) {
      const card = await em.findOne(Card, { title });
      if (!card) {
        throw new Error(`Carte introuvable : ${title}. Lance d'abord db:seed.`);
      }
      const owned = isNew
        ? null
        : await em.findOne(UserCardsEntity, { user, card });
      if (!owned) {
        em.create(UserCardsEntity, {
          user,
          card,
          quantity,
          firstObtainedAt: new Date(),
        });
        created++;
      } else if (owned.quantity !== quantity) {
        owned.quantity = quantity;
        updated++;
      } else {
        ignored++;
      }
    }
    await em.flush();
    console.log(
      `Joueur ${DEMO_EMAIL} : ${isNew ? 'créé' : 'déjà présent (ignoré)'}. ` +
        `Collection : ${created} créée(s), ${updated} mise(s) à jour, ${ignored} ignorée(s).`,
    );
  } finally {
    await orm.close();
  }
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
