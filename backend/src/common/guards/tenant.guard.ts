import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from '@nestjs/common';
import { JwtPayload } from '../../modules/auth/interfaces/jwt-payload.interface';
import { API_MESSAGES } from '../../constants/api-messages';

@Injectable()
export class TenantGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context
      .switchToHttp()
      .getRequest<{ user: JwtPayload; params: Record<string, string> }>();
    const user = request.user;
    const routeOrgId = request.params?.organizationId;

    if (!routeOrgId) {
      return true;
    }

    if (user?.currentOrganizationId == null) {
      throw new ForbiddenException(API_MESSAGES.NO_TENANT_CONTEXT);
    }

    const routeOrgIdNum = Number.parseInt(routeOrgId, 10);
    if (user.currentOrganizationId !== routeOrgIdNum) {
      throw new ForbiddenException(API_MESSAGES.TENANT_MISMATCH);
    }

    return true;
  }
}
