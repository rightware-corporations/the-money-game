/** Pure policies. Identity and grants must originate from trusted server-side sources. */
export type Role = 'player' | 'partner' | 'content_editor' | 'finance_operator' | 'admin';
export type Principal = Readonly<{ userId: string; roles: readonly Role[] }>;
export type Grant = Readonly<{ userId: string; seasonId: string; status: 'active' | 'revoked' | 'refunded'; startsAt: number; expiresAt: number | null }>;
export type Action = 'content:manage' | 'finance:reconcile' | 'users:manage' | 'audit:read' | 'affiliate:read-own';
const permissions: Readonly<Record<Action, readonly Role[]>> = {
  'content:manage': ['content_editor', 'admin'],
  'finance:reconcile': ['finance_operator', 'admin'],
  'users:manage': ['admin'],
  'audit:read': ['admin'],
  'affiliate:read-own': ['partner'],
};
export function canPerform(principal: Principal | null, action: Action): boolean {
  return !!principal?.userId && (permissions[action] ?? []).some(role => principal.roles.includes(role));
}
export function canAccessSeason(principal: Principal | null, grant: Grant | null, seasonId: string, now: number): boolean {
  return !!principal?.userId && !!grant && grant.userId === principal.userId && grant.seasonId === seasonId && grant.status === 'active' && Number.isFinite(now) && Number.isFinite(grant.startsAt) && grant.startsAt <= now && (grant.expiresAt === null || (Number.isFinite(grant.expiresAt) && now < grant.expiresAt));
}
export function canReadOwnAffiliate(principal: Principal | null, ownerId: string): boolean {
  return !!ownerId && principal?.userId === ownerId && canPerform(principal, 'affiliate:read-own');
}
export function canWriteProgress(principal: Principal | null, ownerId: string, grant: Grant | null, seasonId: string, now: number): boolean {
  return !!ownerId && principal?.userId === ownerId && canAccessSeason(principal, grant, seasonId, now);
}
