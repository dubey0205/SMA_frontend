import { UserRole } from '../types';

/**
 * Central permission matrix (client-side RBAC).
 * `hasPermission` in AuthContext and the route/menu guards all read from here,
 * and the admin Permission Matrix screen renders it.
 */

export interface PermissionDef {
  key: string;
  label: string;
  group: string;
}

// Mirrors the backend permission catalogue (identity/permissions.catalogue.js):
// the authorisation vocabulary of the four live workflows plus platform admin.
export const ALL_PERMISSIONS: PermissionDef[] = [
  { key: 'manage_users', label: 'Manage Users', group: 'Administration' },
  { key: 'manage_school', label: 'Manage School', group: 'Administration' },
  { key: 'manage_settings', label: 'Manage Settings', group: 'Administration' },
  { key: 'manage_roles', label: 'Manage Roles & Permissions', group: 'Administration' },
  { key: 'view_students', label: 'View Students', group: 'Academic' },
  { key: 'view_staff', label: 'View Staff', group: 'Academic' },
  { key: 'view_analytics', label: 'View Analytics', group: 'Academic' },
  { key: 'manage_admissions', label: 'Manage Admissions', group: 'Admission' },
  { key: 'decide_admission', label: 'Decide Admission Outcome', group: 'Admission' },
  { key: 'record_admission_payment', label: 'Record Admission Payment', group: 'Admission' },
  { key: 'mark_attendance', label: 'Mark Attendance', group: 'Attendance' },
  { key: 'view_attendance', label: 'View Attendance', group: 'Attendance' },
  { key: 'manage_fees', label: 'Manage Fee Relationships', group: 'Fees' },
  { key: 'approve_concession', label: 'Approve Fee Concessions', group: 'Fees' },
  { key: 'view_fees', label: 'View Fee Relationships', group: 'Fees' },
  { key: 'manage_development', label: 'Manage Student Development', group: 'Development' },
  { key: 'approve_intervention', label: 'Approve Interventions', group: 'Development' },
  { key: 'view_development', label: 'View Student Development', group: 'Development' },
  { key: 'view_notifications', label: 'View Notifications', group: 'General' },
];

/** `['all']` is a wildcard granting every permission. Mirrors the backend defaults. */
export const ROLE_PERMISSIONS: Record<UserRole, string[]> = {
  [UserRole.ADMIN]: ['all'],
  [UserRole.PRINCIPAL]: ['view_analytics', 'view_students', 'view_staff', 'view_notifications', 'manage_admissions', 'decide_admission', 'record_admission_payment', 'view_attendance', 'view_fees', 'approve_concession', 'view_development', 'approve_intervention'],
  [UserRole.TEACHER]: ['view_students', 'view_notifications', 'mark_attendance', 'view_attendance', 'manage_development', 'view_development'],
  [UserRole.ACCOUNTANT]: ['view_students', 'view_notifications', 'record_admission_payment', 'manage_fees', 'view_fees'],
  [UserRole.LIBRARIAN]: ['view_students', 'view_notifications'],
  [UserRole.PARENT]: ['view_notifications'],
  [UserRole.STUDENT]: ['view_notifications'],
};

export const ROLE_LABELS: Record<UserRole, string> = {
  [UserRole.ADMIN]: 'Admin',
  [UserRole.PRINCIPAL]: 'Principal',
  [UserRole.TEACHER]: 'Teacher',
  [UserRole.ACCOUNTANT]: 'Accountant',
  [UserRole.LIBRARIAN]: 'Librarian',
  [UserRole.PARENT]: 'Parent',
  [UserRole.STUDENT]: 'Student',
};

/**
 * Editable overrides layered on top of the defaults above. The admin Permission
 * Matrix screen writes here; everything that calls `roleHasPermission` reads it,
 * so toggles take effect for each role. Persisted to localStorage for the demo.
 */
const PERMISSIONS_STORAGE_KEY = 'vidyahive_role_permissions';

let roleOverrides: Partial<Record<UserRole, string[]>> = loadOverrides();

function loadOverrides(): Partial<Record<UserRole, string[]>> {
  try {
    const raw = localStorage.getItem(PERMISSIONS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') return parsed as Partial<Record<UserRole, string[]>>;
    }
  } catch {
    /* ignore malformed storage */
  }
  return {};
}

function persistOverrides() {
  try {
    localStorage.setItem(PERMISSIONS_STORAGE_KEY, JSON.stringify(roleOverrides));
  } catch {
    /* ignore */
  }
}

/** Effective permission list for a role (override if edited, else the default). */
export const getRolePermissions = (role: UserRole): string[] =>
  roleOverrides[role] ?? ROLE_PERMISSIONS[role] ?? [];

export const roleHasPermission = (role: UserRole, permission: string): boolean => {
  const perms = getRolePermissions(role);
  return perms.includes('all') || perms.includes(permission);
};

/** Grant/revoke a single permission for a role; returns the new permission list. */
export const setRolePermission = (role: UserRole, permission: string, allowed: boolean): string[] => {
  const current = new Set(getRolePermissions(role));
  if (allowed) current.add(permission);
  else current.delete(permission);
  const next = Array.from(current);
  roleOverrides = { ...roleOverrides, [role]: next };
  persistOverrides();
  return next;
};

/** Restore all roles to their built-in defaults. */
export const resetRolePermissions = (): void => {
  roleOverrides = {};
  persistOverrides();
};
