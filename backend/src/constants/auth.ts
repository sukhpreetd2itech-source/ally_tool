export const AUTH_CONSTANTS = {
  REFRESH_COOKIE_NAME: 'refresh_token',
  ACCESS_TOKEN_HEADER: 'Authorization',
  BEARER_PREFIX: 'Bearer ',
} as const;

export const ROLE_NAMES = {
  OWNER: 'Owner',
  MEMBER: 'Member',
} as const;
