export interface JwtPayload {
  /** User id (integer, stored as string in JWT). */
  sub: string;
  email: string;
  currentOrganizationId?: number;
  permissions: string[];
}
