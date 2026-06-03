export const PERMISSION_KEYS = {
  ORG_CREATE: "org:create",
  ORG_READ: "org:read",
  ORG_UPDATE: "org:update",
  USER_INVITE: "user:invite",
  USER_READ: "user:read",
  USER_REMOVE: "user:remove",
  ROLE_MANAGE: "role:manage",
} as const;

export type PermissionKey = (typeof PERMISSION_KEYS)[keyof typeof PERMISSION_KEYS];
