import { jest } from '@jest/globals';
import { GUARDS_METADATA } from '@nestjs/common/constants';
import { BoosterResolver } from '../booster.resolver';
import type { BoosterService } from '../booster.service';
import { GqlAdminAuthGuard } from '../../auth/guards/gql-admin-auth.guard';
import { GqlPlayerOrAdminAuthGuard } from '../../auth/guards/gql-player-or-admin-auth.guard';
import { GqlJwtAuthGuard } from '../../auth/guards/gql-jwt-auth.guard';

function guardsOf(method: string): unknown[] {
  return (
    Reflect.getMetadata(
      GUARDS_METADATA,
      (BoosterResolver as any).prototype[method],
    ) ?? []
  );
}

describe('BoosterResolver', () => {
  let resolver: BoosterResolver;
  const service = {
    findAll: jest.fn<(...args: any[]) => any>(),
    findAvailable: jest.fn<(...args: any[]) => any>(),
    findPity: jest.fn<(...args: any[]) => any>(),
  };

  beforeEach(() => {
    jest.resetAllMocks();
    resolver = new BoosterResolver(service as unknown as BoosterService);
  });

  it('boosters delegates to findAll', async () => {
    service.findAll.mockResolvedValue([{ id: 1 }]);
    await expect(resolver.boosters()).resolves.toEqual([{ id: 1 }]);
  });

  it('availableBoosters delegates to findAvailable', async () => {
    service.findAvailable.mockResolvedValue([{ id: 2 }]);
    await expect(resolver.availableBoosters()).resolves.toEqual([{ id: 2 }]);
  });

  it('myBoosterPity returns the current player progress, players only', async () => {
    service.findPity.mockResolvedValue([{ boosterId: 1, packsOpened: 2 }]);
    await expect(resolver.myBoosterPity({ id: 7 })).resolves.toEqual([
      { boosterId: 1, packsOpened: 2 },
    ]);
    expect(service.findPity).toHaveBeenCalledWith(7);
    expect(guardsOf('myBoosterPity')).toEqual([GqlJwtAuthGuard]);
  });

  it('the full booster list is admin only', () => {
    expect(guardsOf('boosters')).toEqual([GqlAdminAuthGuard]);
  });

  it('the available boosters accept players and admins', () => {
    expect(guardsOf('availableBoosters')).toEqual([GqlPlayerOrAdminAuthGuard]);
  });
});
