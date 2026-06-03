export const NOT_DELETED = { deletedAt: null } as const;

export function auditCreateFields(userId?: number) {
  return {
    createdBy: userId,
    updatedBy: userId,
  };
}

export function auditUpdateFields(userId?: number) {
  return {
    updatedBy: userId,
  };
}

export function auditDeleteFields(userId?: number) {
  return {
    deletedAt: new Date(),
    deletedBy: userId,
  };
}
