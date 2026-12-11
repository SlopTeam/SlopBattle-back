import {
  BadRequestException,
  ConflictException,
  Injectable,
} from '@nestjs/common';
import { EntityManager, LockMode } from '@mikro-orm/postgresql';
import { User } from '../user/entities/user.entity';
import { UserCardsEntity } from '../user-cards/entities/user-cards.entity';
import { drawPack, newSeed, seededRng } from './draw.helper';
import { CHAD_RARITY_ID, GUARANTEED_LAST_MIN_PACK_SIZE } from './booster.constants';
import { UserBoosterPityEntity } from './entities/user-booster-pity.entity';
import { BoosterDraw } from './models/booster-draw.model';
import { DrawOptionsInput } from './dto/draw-options.input';
import { BoosterEntity } from './entities/booster.entity';
import { BoosterCardsEntity } from './entities/booster-cards.entity';
import { BoosterRarityEntity } from './entities/booster-rarity.entity';
import { Card } from '../cards/card.entity';
import { RarityEntity } from '../rarity/rarity.entity';
import { CreateBoosterInput, UpdateBoosterInput } from './dto/booster.inputs';
import {
  AddCardToBoosterInput,
  UpdateBoosterCardInput,
} from './dto/booster-cards.inputs';
import {
  AddRarityToBoosterInput,
  UpdateBoosterRarityInput,
} from './dto/booster-rarity.inputs';

const cardPopulate = ['categories', 'types', 'rarity', 'media'] as const;

@Injectable()
export class BoosterService {
  constructor(private readonly em: EntityManager) {}

  async findPity(userId: number) {
    const rows = await this.em.find(UserBoosterPityEntity, { user: userId });
    return rows.map((row) => ({ boosterId: row.booster.id, packsOpened: row.packsOpened }));
  }

  findAll() {
    return this.em.find(BoosterEntity, {});
  }

  /** Boosters a player can buy: active, and `now` inside the availability window. */
  findAvailable(now = new Date()) {
    return this.em.find(
      BoosterEntity,
      {
        isActive: true,
        availableFrom: { $lte: now },
        availableUntil: { $gte: now },
      },
      { orderBy: { price: 'asc', id: 'asc' } },
    );
  }

  findOne(id: number) {
    return this.em.findOneOrFail(BoosterEntity, id);
  }

  async create(input: CreateBoosterInput) {
    const booster = this.em.create(BoosterEntity, input);
    await this.em.flush();
    return booster;
  }

  async update(id: number, input: UpdateBoosterInput) {
    const booster = await this.findOne(id);
    this.em.assign(booster, input);
    await this.em.flush();
    return booster;
  }

  async remove(id: number) {
    await this.em.nativeDelete(BoosterCardsEntity, { booster: id });
    await this.em.nativeDelete(BoosterRarityEntity, { booster: id });
    await this.em.nativeDelete(UserBoosterPityEntity, { booster: id });
    await this.em.nativeDelete(BoosterEntity, id);
    return true;
  }

  findCards(boosterId: number) {
    return this.em.find(
      BoosterCardsEntity,
      { booster: boosterId },
      { populate: ['card'] },
    );
  }

  async addCard(input: AddCardToBoosterInput) {
    const { boosterId, cardId, ...rest } = input;
    await this.findOne(boosterId);
    await this.em.findOneOrFail(Card, cardId);
    const existing = await this.em.findOne(BoosterCardsEntity, {
      booster: boosterId,
      card: cardId,
    });
    if (existing) {
      throw new ConflictException('This card is already in the booster');
    }
    const boosterCard = this.em.create(BoosterCardsEntity, {
      booster: boosterId,
      card: cardId,
      ...rest,
    });
    await this.em.flush();
    await this.em.populate(boosterCard, ['card']);
    return boosterCard;
  }

  async updateCard(id: number, input: UpdateBoosterCardInput) {
    const boosterCard = await this.em.findOneOrFail(
      BoosterCardsEntity,
      id,
      { populate: ['card'] },
    );
    this.em.assign(boosterCard, input);
    await this.em.flush();
    return boosterCard;
  }

  async removeCard(id: number) {
    await this.em.nativeDelete(BoosterCardsEntity, id);
    return true;
  }

  findRarities(boosterId: number) {
    return this.em.find(
      BoosterRarityEntity,
      { booster: boosterId },
      { populate: ['rarity'] },
    );
  }

  async addRarity(input: AddRarityToBoosterInput) {
    const { boosterId, rarityId, ...rest } = input;
    await this.findOne(boosterId);
    await this.em.findOneOrFail(RarityEntity, rarityId);
    const existing = await this.em.findOne(BoosterRarityEntity, {
      booster: boosterId,
      rarity: rarityId,
    });
    if (existing) {
      throw new ConflictException('This rarity is already in the booster');
    }
    const boosterRarity = this.em.create(BoosterRarityEntity, {
      booster: boosterId,
      rarity: rarityId,
      ...rest,
    });
    await this.em.flush();
    await this.em.populate(boosterRarity, ['rarity']);
    return boosterRarity;
  }

  async updateRarity(id: number, input: UpdateBoosterRarityInput) {
    const boosterRarity = await this.em.findOneOrFail(
      BoosterRarityEntity,
      id,
      { populate: ['rarity'] },
    );
    this.em.assign(boosterRarity, input);
    await this.em.flush();
    return boosterRarity;
  }

  async removeRarity(id: number) {
    await this.em.nativeDelete(BoosterRarityEntity, id);
    return true;
  }

  /**
   * Opens a booster for a player, all server-side and in one transaction:
   * pays the price in coins, draws the cards, adds them to the collection.
   * Players can't pass draw options: forcing is only reachable through the admin `drawBooster`.
   */
  openBooster(userId: number, boosterId: number): Promise<BoosterDraw> {
    return this.em.transactional(async (em) => {
      const booster = await em.findOneOrFail(BoosterEntity, boosterId);
      const now = new Date();
      if (
        !booster.isActive ||
        now < booster.availableFrom ||
        now > booster.availableUntil
      ) {
        throw new BadRequestException('This booster is not available');
      }

      const user = await em.findOneOrFail(User, userId, {
        lockMode: LockMode.PESSIMISTIC_WRITE,
      });
      if (user.coins < booster.price) {
        throw new BadRequestException('Not enough coins');
      }

      const pity = booster.pityGoal
        ? ((await em.findOne(UserBoosterPityEntity, { user: userId, booster })) ??
          em.create(UserBoosterPityEntity, { user: userId, booster }))
        : null;
      // Goal reached: this pack is "maxed" and the count starts over.
      const maxed = !!pity && pity.packsOpened >= booster.pityGoal!;
      const draw = await this.draw(em, booster, { maxed });
      if (pity) pity.packsOpened = maxed ? 0 : pity.packsOpened + 1;
      user.coins -= booster.price;
      for (const card of draw.cards) {
        const owned = await em.findOne(UserCardsEntity, { user: userId, card });
        if (owned) owned.quantity += 1;
        else
          em.create(UserCardsEntity, {
            user: userId,
            card,
            quantity: 1,
            firstObtainedAt: now,
          });
        await em.flush(); // so the next findOne sees a card created just above
      }
      return draw;
    });
  }

  /** Admin/test draw: no payment, nothing stored, ignores availability; honours seed and forcing. */
  async drawBooster(boosterId: number, options?: DrawOptionsInput | null) {
    // GraphQL passes null (not undefined) when the client sends `options: null`
    return this.draw(this.em, await this.findOne(boosterId), options ?? {});
  }

  /**
   * Rarity weighted by booster_rarity.dropRate, then a uniform card within it.
   * Pool = the booster's own cards when it has some (event/banner booster), else every card.
   * Packs of 5+ cards: the last card is Chad or rarer.
   * Maxed pack (pity goal reached): cards below Chad leave the pool and the first random slot is a banner card.
   * The same seed (and maxed flag) gives the same draw as long as the booster's pool and rates are unchanged.
   */
  private async draw(
    em: EntityManager,
    booster: BoosterEntity,
    options: DrawOptionsInput = {},
  ): Promise<BoosterDraw> {
    const seed = options.seed ?? newSeed();
    const forcedIds = options.cardIds ?? [];
    if (forcedIds.length > booster.numberOfCards) {
      throw new BadRequestException('More forced cards than the booster holds');
    }
    const forced = forcedIds.length
      ? await em.find(Card, { id: { $in: forcedIds } }, { populate: cardPopulate })
      : [];
    if (new Set(forcedIds).size !== forced.length) {
      throw new BadRequestException('Unknown forced card id');
    }

    const rarities = await em.find(BoosterRarityEntity, { booster: booster.id });
    const boosterCards = await em.find(BoosterCardsEntity, { booster: booster.id });
    // ponytail: loads the whole catalog for a normal booster; fine for a few hundred cards, query per rarity if it grows.
    let pool = await em.find(
      Card,
      boosterCards.length
        ? { id: { $in: boosterCards.map((bc) => bc.card.id) } }
        : {},
      { populate: cardPopulate, orderBy: { id: 'asc' } }, // stable order, needed for seed replay
    );
    const rates =
      options.rarityId != null
        ? [{ rarityId: options.rarityId, dropRate: 1 }]
        : rarities.map((r) => ({ rarityId: r.rarity.id, dropRate: r.dropRate }));
    const bannerIds = new Set(
      boosterCards.filter((bc) => bc.isBanner).map((bc) => bc.card.id),
    );
    const chadOrder =
      (await em.findOneOrFail(RarityEntity, CHAD_RARITY_ID)).sortOrder ?? 0;
    const banner = options.maxed ? pool.filter((c) => bannerIds.has(c.id)) : [];
    if (options.maxed) {
      pool = pool.filter((c) => (c.rarity.sortOrder ?? 0) >= chadOrder);
    }
    const minLastSortOrder =
      booster.numberOfCards >= GUARANTEED_LAST_MIN_PACK_SIZE && options.rarityId == null
        ? chadOrder
        : undefined;

    const byId = new Map(forced.map((c) => [c.id, c]));
    let drawn: Card[];
    try {
      drawn = drawPack(
        pool,
        rates,
        booster.numberOfCards - forcedIds.length,
        seededRng(seed),
        banner,
        minLastSortOrder,
      );
    } catch {
      throw new BadRequestException(
        'This booster has no drawable card (check its rarity rates, and that it can give a Chad or rarer card)',
      );
    }
    const cards = [...forcedIds.map((id) => byId.get(id)!), ...drawn];
    return { seed, cards };
  }
}
