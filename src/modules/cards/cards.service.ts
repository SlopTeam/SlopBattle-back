import { BadRequestException, Injectable } from '@nestjs/common';
import { EntityManager } from '@mikro-orm/postgresql';
import type { FilterQuery, FindOptions } from '@mikro-orm/core';
import { Card } from './card.entity';
import { CardSort, CardsPage } from './models/cards-page.model';
import {
  CardsFilterInput,
  CreateCardInput,
  UpdateCardInput,
} from './dto/card.inputs';
import { PaginationHelper } from '../shared/pagination.helper';

const populate = ['categories', 'types', 'rarity', 'media'] as const;

// id last: rows with the same sort value keep a stable order across pages
const orderBy: Record<CardSort, FindOptions<Card>['orderBy']> = {
  [CardSort.TITLE_ASC]: [{ title: 'asc' }, { id: 'asc' }],
  [CardSort.TITLE_DESC]: [{ title: 'desc' }, { id: 'asc' }],
  [CardSort.RARITY_DESC]: [
    { rarity: 'desc' },
    { title: 'asc' },
    { id: 'asc' },
  ],
  [CardSort.NEWEST]: [{ createdAt: 'desc' }, { id: 'asc' }],
};

// an uploaded media wins over a legacy link: setting one clears the other
function toImage({ mediaId, imageUrl }: UpdateCardInput) {
  if (mediaId != null) return { media: mediaId, imageUrl: null };
  if (imageUrl) return { media: null, imageUrl };
  return {};
}

@Injectable()
export class CardsService {
  constructor(private readonly em: EntityManager) {}

  findAll(filter?: CardsFilterInput) {
    return this.em.find(Card, this.toWhere(filter), { populate });
  }

  async findPage(
    filter: CardsFilterInput | undefined,
    page: number,
    pageSize: number,
    sort: CardSort,
  ): Promise<CardsPage> {
    const window = PaginationHelper.pageWindow(page, pageSize);
    const [items, total] = await this.em.findAndCount(
      Card,
      this.toWhere(filter),
      {
        populate,
        orderBy: orderBy[sort],
        limit: window.limit,
        offset: window.offset,
      },
    );
    return PaginationHelper.toPage(items, total, window);
  }

  // values inside one filter are OR-ed, different filters are AND-ed
  private toWhere(filter?: CardsFilterInput): FilterQuery<Card> {
    const where: FilterQuery<Card> = {};
    const search = filter?.search?.trim();
    if (search) {
      where.title = { $ilike: `%${PaginationHelper.escapeLike(search)}%` };
    }
    if (filter?.rarityId != null) {
      where.rarity = filter.rarityId;
    }
    if (filter?.categoryIds?.length) {
      where.categories = { id: { $in: filter.categoryIds } };
    }
    if (filter?.typeIds?.length) {
      where.types = { id: { $in: filter.typeIds } };
    }
    return where;
  }

  findOne(id: number) {
    return this.em.findOneOrFail(Card, id, { populate });
  }

  async create(input: CreateCardInput) {
    const { categoryIds, typeIds, rarityId, mediaId, imageUrl, ...data } =
      input;
    if (mediaId == null && !imageUrl) {
      throw new BadRequestException('Une image est obligatoire.');
    }
    const card = this.em.create(Card, {
      ...data,
      ...toImage({ mediaId, imageUrl }),
      rarity: rarityId,
      categories: categoryIds ?? [],
      types: typeIds ?? [],
    });
    await this.em.flush();
    // assigned ids are bare references; load them so name resolves
    await this.em.populate(card, populate, { refresh: true });
    return card;
  }

  async update(id: number, input: UpdateCardInput) {
    const card = await this.findOne(id);
    const { categoryIds, typeIds, rarityId, mediaId, imageUrl, ...data } =
      input;
    this.em.assign(card, {
      ...data,
      ...toImage({ mediaId, imageUrl }),
      ...(rarityId != null && { rarity: rarityId }),
      ...(categoryIds && { categories: categoryIds }),
      ...(typeIds && { types: typeIds }),
    });
    await this.em.flush();
    // assigned ids are bare references; load them so name resolves
    await this.em.populate(card, populate, { refresh: true });
    return card;
  }

  async remove(id: number) {
    await this.em.nativeDelete(Card, id);
    return true;
  }
}
