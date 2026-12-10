import { ExecutionContext, Injectable } from '@nestjs/common';
import { GqlAdminAuthGuard } from './gql-admin-auth.guard';

/** Admin token required, except when NODE_ENV=development (local testing, e.g. from Postman). */
@Injectable()
export class GqlAdminOrDevGuard extends GqlAdminAuthGuard {
  canActivate(context: ExecutionContext) {
    return process.env.NODE_ENV === 'development' || super.canActivate(context);
  }
}
