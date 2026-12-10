import { createHash, randomBytes, randomInt } from 'node:crypto';

/** Returns an integer in [0, max). Default is the CSPRNG; the engine uses seededRng(random seed) so a draw can be replayed. */
export type Rng = (max: number) => number;

/** Random draw id; replaying with it gives back the same draw. */
export const newSeed = () => randomBytes(8).toString('hex');

/** Deterministic Rng from a seed: the n-th call hashes `seed:n`. Modulo bias ~ max/2^48, negligible. */
export function seededRng(seed: string): Rng {
  let n = 0;
  return (max) =>
    createHash('sha256').update(`${seed}:${n++}`).digest().readUIntBE(0, 6) % max;
}

/** Picks one item with probability weight / sum(weights). Items of weight <= 0 never come out. */
export function weightedPick<T>(
  items: T[],
  weight: (item: T) => number,
  rng: Rng = randomInt,
): T {
  const total = items.reduce((sum, item) => sum + Math.max(0, weight(item)), 0);
  if (total <= 0) throw new Error('weightedPick: no item with a positive weight');
  let roll = rng(total);
  for (const item of items) {
    roll -= Math.max(0, weight(item));
    if (roll < 0) return item;
  }
  throw new Error('weightedPick: unreachable');
}

/**
 * Draws `count` cards: rarity weighted by its drop rate, then a uniform card within that rarity.
 * Rarities with no card in the pool are skipped, so the remaining rates share their weight.
 */
export function drawCards<C extends { rarity: { id: number } }>(
  pool: C[],
  rarityRates: { rarityId: number; dropRate: number }[],
  count: number,
  rng: Rng = randomInt,
): C[] {
  const byRarity = new Map<number, C[]>();
  for (const card of pool) {
    const list = byRarity.get(card.rarity.id) ?? [];
    list.push(card);
    byRarity.set(card.rarity.id, list);
  }
  const rates = rarityRates.filter(
    (r) => r.dropRate > 0 && byRarity.has(r.rarityId),
  );
  if (!rates.length) throw new Error('drawCards: no rarity can be drawn');

  return Array.from({ length: count }, () => {
    const cards = byRarity.get(weightedPick(rates, (r) => r.dropRate, rng).rarityId)!;
    return cards[rng(cards.length)];
  });
}

/**
 * Draws a whole pack of `count` cards:
 * - one card of `banner` first when it isn't empty (pity hit),
 * - the last card from rarities of sortOrder >= `minLastSortOrder` when given,
 * - every other card through drawCards.
 */
export function drawPack<C extends { rarity: { id: number; sortOrder?: number | null } }>(
  pool: C[],
  rarityRates: { rarityId: number; dropRate: number }[],
  count: number,
  rng: Rng,
  banner: C[] = [],
  minLastSortOrder?: number,
): C[] {
  const cards: C[] = [];
  if (banner.length && count > 0) cards.push(banner[rng(banner.length)]);
  let rest = count - cards.length;
  const guaranteeLast = minLastSortOrder != null && rest > 0;
  if (guaranteeLast) rest--;
  if (rest > 0) cards.push(...drawCards(pool, rarityRates, rest, rng));
  if (guaranteeLast) {
    const rare = pool.filter((c) => (c.rarity.sortOrder ?? 0) >= minLastSortOrder);
    cards.push(...drawCards(rare, rarityRates, 1, rng));
  }
  return cards;
}
