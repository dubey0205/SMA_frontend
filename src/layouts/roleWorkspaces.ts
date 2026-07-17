import { UserRole } from '../types';

/**
 * Role → workspace mapping.
 *
 * A "workspace" is the role-specific home experience ("what needs my attention
 * today?"). This descriptor is the seam that lets `layouts/` render the right
 * chrome per role and lets `workspaces/<role>/` own that role's screens.
 *
 * Phase 0: descriptors only (labels + landing route). The existing
 * `components/layout/Layout.tsx` and routing are untouched; these values will
 * drive the role-aware layout as screens migrate into `workspaces/` (Phase 3).
 */
export interface WorkspaceDescriptor {
  role: UserRole;
  label: string;
  /** Landing route for this role after login. Matches current App.tsx routes. */
  homeRoute: string;
  /** Short statement of the workspace's job-to-be-done. */
  focus: string;
}

export const ROLE_WORKSPACES: Record<UserRole, WorkspaceDescriptor> = {
  [UserRole.ADMIN]: { role: UserRole.ADMIN, label: 'Admin', homeRoute: '/dashboard', focus: 'Configure the school and oversee everything.' },
  [UserRole.PRINCIPAL]: { role: UserRole.PRINCIPAL, label: 'Principal', homeRoute: '/dashboard', focus: 'Oversight, approvals and academic health.' },
  [UserRole.TEACHER]: { role: UserRole.TEACHER, label: 'Teacher', homeRoute: '/dashboard', focus: 'Attendance, grades and classwork for my classes.' },
  [UserRole.ACCOUNTANT]: { role: UserRole.ACCOUNTANT, label: 'Accountant', homeRoute: '/dashboard', focus: 'Fees, payments and financial reconciliation.' },
  [UserRole.LIBRARIAN]: { role: UserRole.LIBRARIAN, label: 'Librarian', homeRoute: '/dashboard', focus: 'Library catalogue and circulation.' },
  [UserRole.PARENT]: { role: UserRole.PARENT, label: 'Parent', homeRoute: '/dashboard', focus: "My child's progress, attendance and fees." },
  [UserRole.STUDENT]: { role: UserRole.STUDENT, label: 'Student', homeRoute: '/dashboard', focus: 'My results, assignments and mock tests.' },
};

export function getWorkspace(role: UserRole): WorkspaceDescriptor {
  return ROLE_WORKSPACES[role];
}
