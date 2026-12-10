import type { EntityManager } from '@mikro-orm/postgresql';
import { RarityEntity } from '../../modules/rarity/rarity.entity';
import { CategoryEntity } from '../../modules/categories/category.entity';
import { CardTypeEntity } from '../../modules/types/type.entity';
import { Card } from '../../modules/cards/card.entity';
import { BoosterEntity } from '../../modules/boosters/entities/booster.entity';
import { BoosterRarityEntity } from '../../modules/boosters/entities/booster-rarity.entity';
import { BoosterCardsEntity } from '../../modules/boosters/entities/booster-cards.entity';
import {
  CARDS,
  CATEGORIES,
  RARITIES,
  STARTER_BOOSTER,
  TYPES,
  buildAvailabilityWindow,
} from './data';

export interface SeedReport {
  created: number;
  updated: number;
  ignored: number;
}

const emptyReport = (): SeedReport => ({ created: 0, updated: 0, ignored: 0 });

export function formatReport(label: string, report: SeedReport): string {
  return `${label} : ${report.created} créé(e)(s), ${report.updated} mis(e)(s) à jour, ${report.ignored} ignoré(e)(s).`;
}

// None of these tables has a unique constraint on the name/title (except
// categories and types): duplicates already in the database are tolerated, and
// every match is updated.

export async function seedRarities(em: EntityManager): Promise<SeedReport> {
  const report = emptyReport();
  for (const { name, sortOrder } of RARITIES) {
    const existing = await em.find(RarityEntity, { name });
    if (existing.length === 0) {
      em.create(RarityEntity, { name, sortOrder });
      report.created++;
      continue;
    }
    for (const rarity of existing) {
      if (rarity.sortOrder === sortOrder) {
        report.ignored++;
      } else {
        rarity.sortOrder = sortOrder;
        report.updated++;
      }
    }
  }
  await em.flush();
  return report;
}

async function seedNames(
  em: EntityManager,
  entity: typeof CategoryEntity | typeof CardTypeEntity,
  names: string[],
): Promise<SeedReport> {
  const report = emptyReport();
  for (const name of names) {
    const existing = await em.count(entity, { name });
    if (existing > 0) {
      report.ignored++;
    } else {
      em.create(entity, { name });
      report.created++;
    }
  }
  await em.flush();
  return report;
}

export const seedCategories = (em: EntityManager) =>
  seedNames(em, CategoryEntity, CATEGORIES);

export const seedTypes = (em: EntityManager) =>
  seedNames(em, CardTypeEntity, TYPES);

const sameIds = (current: { id: number }[], expected: { id: number }[]) =>
  current.length === expected.length &&
  expected.every(({ id }) => current.some((item) => item.id === id));

export async function seedCards(em: EntityManager): Promise<SeedReport> {
  const report = emptyReport();
  const rarities = await em.find(RarityEntity, {});
  const categories = await em.find(CategoryEntity, {});
  const types = await em.find(CardTypeEntity, {});
  const pick = <T extends { name: string }>(list: T[], name: string): T => {
    const found = list.find((item) => item.name === name);
    if (!found) throw new Error(`Introuvable en base : ${name}`);
    return found;
  };

  for (const data of CARDS) {
    const rarity = pick(rarities, data.rarity);
    const cardCategories = data.categories.map((n) => pick(categories, n));
    const cardTypes = data.types.map((n) => pick(types, n));

    const existing = await em.find(
      Card,
      { title: data.title },
      { populate: ['categories', 'types', 'rarity'] },
    );
    if (existing.length === 0) {
      em.create(Card, {
        title: data.title,
        description: data.description,
        rarity,
        categories: cardCategories,
        types: cardTypes,
      });
      report.created++;
      continue;
    }
    for (const card of existing) {
      let changed = false;
      if (card.description !== data.description) {
        card.description = data.description;
        changed = true;
      }
      if (card.rarity.id !== rarity.id) {
        card.rarity = rarity;
        changed = true;
      }
      if (!sameIds(card.categories.getItems(), cardCategories)) {
        card.categories.set(cardCategories);
        changed = true;
      }
      if (!sameIds(card.types.getItems(), cardTypes)) {
        card.types.set(cardTypes);
        changed = true;
      }
      if (changed) report.updated++;
      else report.ignored++;
    }
  }
  await em.flush();
  return report;
}

export async function seedBooster(em: EntityManager): Promise<SeedReport> {
  const report = emptyReport();
  const { dropRates, featuredCards, ...fields } = STARTER_BOOSTER;
  const values = { ...fields, ...buildAvailabilityWindow() };

  let boosters = await em.find(BoosterEntity, { name: fields.name });
  if (boosters.length === 0) {
    boosters = [em.create(BoosterEntity, values)];
    report.created++;
  } else {
    // The window is always rewritten, so the booster counts as updated.
    for (const booster of boosters) em.assign(booster, values);
    report.updated += boosters.length;
  }
  await em.flush();

  const rarities = await em.find(RarityEntity, {});
  const cards = await em.find(Card, {}, { populate: ['rarity'] });
  const seededTitles = new Set(CARDS.map((card) => card.title));

  for (const booster of boosters) {
    for (const [rarityName, dropRate] of Object.entries(dropRates)) {
      for (const rarity of rarities.filter((r) => r.name === rarityName)) {
        const links = await em.find(BoosterRarityEntity, { booster, rarity });
        if (links.length === 0) {
          em.create(BoosterRarityEntity, { booster, rarity, dropRate });
          report.created++;
          continue;
        }
        for (const link of links) {
          if (link.dropRate === dropRate) {
            report.ignored++;
          } else {
            link.dropRate = dropRate;
            report.updated++;
          }
        }
      }
    }

    for (const card of cards.filter((c) => seededTitles.has(c.title))) {
      const isBanner = featuredCards.includes(card.title);
      const links = await em.find(BoosterCardsEntity, { booster, card });
      if (links.length === 0) {
        em.create(BoosterCardsEntity, { booster, card, isBanner });
        report.created++;
        continue;
      }
      for (const link of links) {
        if (link.isBanner === isBanner) {
          report.ignored++;
        } else {
          link.isBanner = isBanner;
          report.updated++;
        }
      }
    }
  }
  await em.flush();
  return report;
}
