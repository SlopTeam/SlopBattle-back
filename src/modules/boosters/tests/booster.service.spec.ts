import { jest } from '@jest/globals';
import { BoosterService } from '../booster.service';
import { BoosterEntity } from '../entities/booster.entity';
import { UserBoosterPityEntity } from '../entities/user-booster-pity.entity';

describe('BoosterService', () => {
  let service: BoosterService;
  const em = {
    find: jest.fn<(...args: any[]) => any>(),
  };

  beforeEach(() => {
    jest.resetAllMocks();
    service = new BoosterService(em as any);
  });

  it('findPity returns the player progress per booster', async () => {
    em.find.mockResolvedValue([{ booster: { id: 3 }, packsOpened: 4 }]);
    await expect(service.findPity(7)).resolves.toEqual([{ boosterId: 3, packsOpened: 4 }]);
    expect(em.find).toHaveBeenCalledWith(UserBoosterPityEntity, { user: 7 });
  });

  it('findAll returns every booster', async () => {
    em.find.mockResolvedValue([{ id: 1 }]);
    await expect(service.findAll()).resolves.toEqual([{ id: 1 }]);
    expect(em.find).toHaveBeenCalledWith(BoosterEntity, {});
  });

  it('findAvailable keeps active boosters whose window contains now', async () => {
    const now = new Date('2026-12-10T10:00:00.000Z');
    em.find.mockResolvedValue([{ id: 1 }]);

    await expect(service.findAvailable(now)).resolves.toEqual([{ id: 1 }]);
    expect(em.find).toHaveBeenCalledWith(
      BoosterEntity,
      {
        isActive: true,
        availableFrom: { $lte: now },
        availableUntil: { $gte: now },
      },
      { orderBy: { price: 'asc', id: 'asc' } },
    );
  });

  it('findAvailable defaults to the current date', async () => {
    em.find.mockResolvedValue([]);
    const before = Date.now();

    await service.findAvailable();

    const where = em.find.mock.calls[0]?.[1];
    expect(where.availableFrom.$lte.getTime()).toBeGreaterThanOrEqual(before);
    expect(where.availableUntil.$gte).toBe(where.availableFrom.$lte);
  });
});
