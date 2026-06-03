export const PERMISSION_KEYS = {
  ORG_CREATE: 'org:create',
  ORG_READ: 'org:read',
  ORG_UPDATE: 'org:update',
  USER_INVITE: 'user:invite',
  USER_READ: 'user:read',
  USER_REMOVE: 'user:remove',
  ROLE_MANAGE: 'role:manage',
  VAULT_READ: 'vault:read',
  VAULT_CREATE: 'vault:create',
  VAULT_UPDATE: 'vault:update',
  VAULT_DELETE: 'vault:delete',
} as const;

export const OWNER_PERMISSIONS = Object.values(PERMISSION_KEYS);

export const MEMBER_PERMISSIONS = [
  PERMISSION_KEYS.ORG_READ,
  PERMISSION_KEYS.USER_READ,
  PERMISSION_KEYS.VAULT_READ,
  PERMISSION_KEYS.VAULT_CREATE,
  PERMISSION_KEYS.VAULT_UPDATE,
];
