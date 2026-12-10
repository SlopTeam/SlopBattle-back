import { jest } from '@jest/globals';
import { GqlAdminAuthGuard } from '../guards/gql-admin-auth.guard';
import { GqlAdminOrDevGuard } from '../guards/gql-admin-or-dev.guard';

describe('GqlAdminOrDevGuard', () => {
  const env = process.env.NODE_ENV;
  const adminCheck = jest
    .spyOn(GqlAdminAuthGuard.prototype, 'canActivate')
    .mockReturnValue(false);
  afterEach(() => {
    process.env.NODE_ENV = env;
    adminCheck.mockClear();
  });

  it('lets any request through in development', () => {
    process.env.NODE_ENV = 'development';
    expect(new GqlAdminOrDevGuard().canActivate({} as any)).toBe(true);
    expect(adminCheck).not.toHaveBeenCalled();
  });

  it.each(['production', undefined])('requires an admin when NODE_ENV=%p', (value) => {
    if (value === undefined) delete process.env.NODE_ENV;
    else process.env.NODE_ENV = value;
    expect(new GqlAdminOrDevGuard().canActivate({} as any)).toBe(false);
    expect(adminCheck).toHaveBeenCalled();
  });
});
