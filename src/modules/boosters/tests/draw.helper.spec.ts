import { drawCards, drawPack, newSeed, seededRng, weightedPick } from '../draw.helper';

describe('weightedPick', () => {
  const items = [
    { id: 'a', w: 1 },
    { id: 'zero', w: 0 },
    { id: 'b', w: 3 },
  ];

  it('maps each roll to the item owning that slice of the total weight', () => {
    expect(weightedPick(items, (i) => i.w, () => 0).id).toBe('a');
    expect(weightedPick(items, (i) => i.w, () => 1).id).toBe('b');
    expect(weightedPick(items, (i) => i.w, () => 3).id).toBe('b');
  });

  it('never picks a zero weight and follows the rates over many draws', () => {
    const counts: Record<string, number> = { a: 0, zero: 0, b: 0 };
    for (let n = 0; n < 4000; n++) counts[weightedPick(items, (i) => i.w).id]++;
    expect(counts.zero).toBe(0);
    expect(counts.b / counts.a).toBeGreaterThan(2.4);
    expect(counts.b / counts.a).toBeLessThan(3.6);
  });

  it('throws when nothing has a positive weight', () => {
    expect(() => weightedPick([{ w: 0 }], (i) => i.w)).toThrow();
  });
});

describe('drawCards', () => {
  const pool = [
    { id: 1, rarity: { id: 10 } },
    { id: 2, rarity: { id: 10 } },
    { id: 3, rarity: { id: 20 } },
  ];

  it('draws the requested count from the pool only', () => {
    const drawn = drawCards(pool, [{ rarityId: 10, dropRate: 90 }, { rarityId: 20, dropRate: 10 }], 5);
    expect(drawn).toHaveLength(5);
    drawn.forEach((c) => expect(pool).toContain(c));
  });

  it('skips rarities with no card in the pool', () => {
    const drawn = drawCards(pool, [{ rarityId: 99, dropRate: 1000 }, { rarityId: 20, dropRate: 1 }], 3);
    expect(drawn.map((c) => c.id)).toEqual([3, 3, 3]);
  });

  it('throws when no rarity of the booster has cards', () => {
    expect(() => drawCards(pool, [{ rarityId: 99, dropRate: 1 }], 1)).toThrow();
  });
});

describe('seededRng', () => {
  const pool = Array.from({ length: 20 }, (_, i) => ({ id: i, rarity: { id: i % 3 } }));
  const rates = [{ rarityId: 0, dropRate: 70 }, { rarityId: 1, dropRate: 25 }, { rarityId: 2, dropRate: 5 }];

  it('replays the same draw for the same seed', () => {
    const a = drawCards(pool, rates, 10, seededRng('abc'));
    const b = drawCards(pool, rates, 10, seededRng('abc'));
    expect(b).toEqual(a);
  });

  it('gives different draws for different seeds', () => {
    const a = drawCards(pool, rates, 10, seededRng(newSeed()));
    const b = drawCards(pool, rates, 10, seededRng(newSeed()));
    expect(b).not.toEqual(a);
  });
});

describe('drawPack', () => {
  // rarity sortOrder 1 = common, 4 = Chad, 5 = rarer
  const common = { id: 1, rarity: { id: 1, sortOrder: 1 } };
  const chad = { id: 2, rarity: { id: 4, sortOrder: 4 } };
  const rarer = { id: 3, rarity: { id: 5, sortOrder: 5 } };
  const pool = [common, chad, rarer];
  const rates = [
    { rarityId: 1, dropRate: 1000 },
    { rarityId: 4, dropRate: 1 },
    { rarityId: 5, dropRate: 1 },
  ];

  it('always ends with Chad or rarer when asked', () => {
    for (let n = 0; n < 200; n++) {
      const pack = drawPack(pool, rates, 5, seededRng(`s${n}`), [], 4);
      expect(pack).toHaveLength(5);
      expect(pack[4].rarity.sortOrder).toBeGreaterThanOrEqual(4);
    }
  });

  it('puts a banner card first on a pity hit', () => {
    const pack = drawPack(pool, rates, 3, seededRng('x'), [rarer]);
    expect(pack[0]).toBe(rarer);
    expect(pack).toHaveLength(3);
  });

  it('throws when nothing in the pool reaches the minimum rarity', () => {
    expect(() => drawPack([common], rates, 5, seededRng('x'), [], 4)).toThrow();
  });
});
