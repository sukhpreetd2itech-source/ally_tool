import { ForbiddenException } from '@nestjs/common';
import { API_MESSAGES } from '../../constants/api-messages';
import { JwtPayload } from '../../modules/auth/interfaces/jwt-payload.interface';

export function requireOrganizationId(user: JwtPayload): number {
  if (user.currentOrganizationId == null) {
    throw new ForbiddenException(API_MESSAGES.NO_TENANT_CONTEXT);
  }
  return user.currentOrganizationId;
}
