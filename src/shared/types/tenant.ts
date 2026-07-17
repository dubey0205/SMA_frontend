/**
 * TenantContext — the schoolId / campusId / academicYearId envelope the
 * frontend attaches to every API call (as headers). Mirrors the backend's
 * RequestContext. This is how "every request is designed around schoolId,
 * campusId and academicYearId" is honoured on the client too.
 *
 * In Phase 0 it defaults to the demo tenant; later it is derived from the
 * authenticated user / school selector.
 */
export interface TenantContext {
  schoolId: string;
  campusId?: string;
  academicYearId?: string;
}

/** Fixed demo tenant — matches the backend's src/shared/constants. */
export const DEMO_TENANT: TenantContext = {
  schoolId: 'school-demo-0001',
  campusId: 'campus-demo-0001',
  academicYearId: 'ay-2026-27',
};

/** Serialize a tenant context to the request headers the backend expects. */
export function tenantHeaders(ctx: TenantContext): Record<string, string> {
  const headers: Record<string, string> = { 'x-school-id': ctx.schoolId };
  if (ctx.campusId) headers['x-campus-id'] = ctx.campusId;
  if (ctx.academicYearId) headers['x-academic-year-id'] = ctx.academicYearId;
  return headers;
}
