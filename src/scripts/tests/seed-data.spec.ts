import {
  CARDS,
  CATEGORIES,
  RARITIES,
  STARTER_BOOSTER,
  TYPES,
  buildAvailabilityWindow,
} from '../seed/data';
import {
  DEMO_COLLECTION,
  DEMO_PASSWORD_ENV,
  assertDemoSeedAllowed,
  readDemoPassword,
} from '../seed/demo-data';

const unique = (values: string[]) => new Set(values).size === values.length;

describe('seed catalog data', () => {
  it('gives every rarity at least one card', () => {
    for (const { name } of RARITIES) {
      expect(CARDS.some((card) => card.rarity === name)).toBe(true);
    }
  });

  it('has unique card titles, category names and type names', () => {
    expect(unique(CARDS.map((card) => card.title))).toBe(true);
    expect(unique(CATEGORIES)).toBe(true);
    expect(unique(TYPES)).toBe(true);
  });

  it('only references existing rarities, categories and types', () => {
    const rarities = RARITIES.map((rarity) => rarity.name);
    for (const card of CARDS) {
      expect(rarities).toContain(card.rarity);
      expect(card.categories.length).toBeGreaterThan(0);
      expect(card.types.length).toBeGreaterThan(0);
      card.categories.forEach((name) => expect(CATEGORIES).toContain(name));
      card.types.forEach((name) => expect(TYPES).toContain(name));
    }
  });

  it('has cards with several categories and several types', () => {
    expect(CARDS.some((card) => card.categories.length > 1)).toBe(true);
    expect(CARDS.some((card) => card.types.length > 1)).toBe(true);
  });
});

describe('starter booster', () => {
  const { dropRates, featuredCards } = STARTER_BOOSTER;

  it('has a drop rate for every rarity, summing to 1000', () => {
    expect(Object.keys(dropRates).sort()).toEqual(
      RARITIES.map((rarity) => rarity.name).sort(),
    );
    const total = Object.values(dropRates).reduce((sum, rate) => sum + rate, 0);
    expect(total).toBe(1000);
  });

  it('features at least one existing card', () => {
    expect(featuredCards.length).toBeGreaterThanOrEqual(1);
    const titles = CARDS.map((card) => card.title);
    featuredCards.forEach((title) => expect(titles).toContain(title));
  });

  it('is active with an availability window containing today', () => {
    const now = new Date();
    const { availableFrom, availableUntil } = buildAvailabilityWindow(now);
    expect(STARTER_BOOSTER.isActive).toBe(true);
    expect(availableFrom.getTime()).toBeLessThanOrEqual(now.getTime());
    expect(availableUntil.getTime()).toBeGreaterThan(now.getTime());
  });
});

describe('demo seed', () => {
  it('refuses to run in production', () => {
    expect(() => assertDemoSeedAllowed({ NODE_ENV: 'production' })).toThrow(
      /production/,
    );
  });

  it('is allowed outside production', () => {
    expect(() =>
      assertDemoSeedAllowed({ NODE_ENV: 'development' }),
    ).not.toThrow();
    expect(() => assertDemoSeedAllowed({})).not.toThrow();
  });

  it('fails with a clear message when the password is missing', () => {
    expect(() => readDemoPassword({})).toThrow(new RegExp(DEMO_PASSWORD_ENV));
  });

  it('reads the password from the environment', () => {
    expect(readDemoPassword({ [DEMO_PASSWORD_ENV]: 'secret-demo' })).toBe(
      'secret-demo',
    );
  });

  it('owns existing cards, including a duplicate', () => {
    const titles = CARDS.map((card) => card.title);
    DEMO_COLLECTION.forEach(({ title }) => expect(titles).toContain(title));
    expect(DEMO_COLLECTION.some(({ quantity }) => quantity > 1)).toBe(true);
  });
});
