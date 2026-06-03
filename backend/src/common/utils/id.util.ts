/** JWT `sub` is a string; database user ids are integers. */
export function parseUserId(sub: string): number {
  const id = Number(sub);
  if (!Number.isInteger(id) || id < 1) {
    throw new Error('Invalid user id in token');
  }
  return id;
}

export function parseRouteId(value: string, label = 'id'): number {
  const id = Number.parseInt(value, 10);
  if (!Number.isInteger(id) || id < 1) {
    throw new Error(`Invalid ${label}`);
  }
  return id;
}
