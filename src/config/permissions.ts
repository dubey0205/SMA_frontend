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

export const ALL_PERMISSIONS: PermissionDef[] = [
  { key: 'view_analytics', label: 'View Analytics', group: 'Academic' },
  { key: 'view_students', label: 'View Students', group: 'Academic' },
  { key: 'view_staff', label: 'View Staff', group: 'Academic' },
  { key: 'manage_users', label: 'Manage Users', group: 'Administration' },
  { key: 'manage_school', label: 'Manage School', group: 'Administration' },
  { key: 'manage_settings', label: 'Manage Settings', group: 'Administration' },
  { key: 'manage_attendance', label: 'Manage Attendance', group: 'Teaching' },
  { key: 'manage_grades', label: 'Manage Grades & Marks', group: 'Teaching' },
  { key: 'manage_classes', label: 'Manage Classes', group: 'Teaching' },
  { key: 'manage_assignments', label: 'Manage Assignments', group: 'Teaching' },
  { key: 'manage_fees', label: 'Manage Fees', group: 'Finance' },
  { key: 'manage_payments', label: 'Manage Payments', group: 'Finance' },
  { key: 'view_financial_reports', label: 'Financial Reports', group: 'Finance' },
  { key: 'manage_library', label: 'Manage Library', group: 'Library' },
  { key: 'manage_hr', label: 'Manage HR / Payroll', group: 'HR' },
  { key: 'manage_pyq', label: 'Manage Question Papers', group: 'Academic' },
  { key: 'view_pyq', label: 'View Question Papers', group: 'Academic' },
  { key: 'manage_mock_tests', label: 'Manage Mock Tests', group: 'Assessments' },
  { key: 'take_mock_tests', label: 'Take Mock Tests', group: 'Assessments' },
  { key: 'manage_notifications', label: 'Manage Notifications', group: 'Communication' },
  { key: 'view_child_info', label: 'View Child Progress', group: 'Family' },
  { key: 'view_results', label: 'View Results', group: 'Student' },
  { key: 'view_notifications', label: 'View Notifications', group: 'General' },
];

/** `['all']` is a wildcard granting every permission. */
export const ROLE_PERMISSIONS: Record<UserRole, string[]> = {
  [UserRole.ADMIN]: ['all'],
  [UserRole.PRINCIPAL]: ['view_analytics', 'view_students', 'view_staff', 'view_pyq', 'view_notifications'],
  [UserRole.TEACHER]: ['manage_attendance', 'manage_grades', 'manage_classes', 'manage_assignments', 'view_students', 'manage_pyq', 'view_pyq', 'manage_mock_tests', 'view_notifications'],
  [UserRole.ACCOUNTANT]: ['manage_fees', 'manage_payments', 'view_financial_reports', 'view_students', 'view_pyq', 'manage_notifications', 'view_notifications'],
  [UserRole.LIBRARIAN]: ['manage_library', 'view_students', 'view_pyq', 'manage_notifications', 'view_notifications'],
  [UserRole.PARENT]: ['view_child_info', 'manage_payments', 'view_notifications'],
  [UserRole.STUDENT]: ['view_results', 'view_pyq', 'take_mock_tests', 'view_notifications'],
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
