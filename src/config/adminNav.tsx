import React from 'react';
import {
  People,
  Receipt,
  NotificationsActive,
  Security,
  Settings,
  HowToReg,
} from '@mui/icons-material';

export interface AdminNavChild {
  title: string;
  path: string;
  icon: React.ReactNode;
}

export interface AdminNavEntry {
  id: string;
  title: string;
  path: string;
  icon: React.ReactNode;
  children?: AdminNavChild[];
}

/**
 * Full catalog of admin navigation tabs. The admin starts with a limited
 * default set (ADMIN_NAV_DEFAULT_IDS) and can enable/disable any of these
 * from the "Customize menu" dialog. Dashboard is always shown separately.
 *
 * Every entry here maps to a live Vidya Hive workflow or a platform-admin
 * surface — no legacy ERP modules.
 */
export const ADMIN_NAV_CATALOG: AdminNavEntry[] = [
  { id: 'admission', title: 'Admission', path: '/admission', icon: <HowToReg /> },
  { id: 'fees', title: 'Fee Relationships', path: '/fees', icon: <Receipt /> },
  { id: 'users', title: 'User Management', path: '/users', icon: <People /> },
  { id: 'notifications', title: 'Notifications', path: '/notifications', icon: <NotificationsActive /> },
  { id: 'permissions', title: 'Permissions', path: '/permissions', icon: <Security /> },
  { id: 'settings', title: 'System Settings', path: '/settings', icon: <Settings /> },
];

/** Limited starting set so the admin sidebar isn't cluttered. */
export const ADMIN_NAV_DEFAULT_IDS = ['admission', 'fees', 'users', 'settings'];

export const ADMIN_NAV_STORAGE_KEY = 'vidyahive_admin_nav';
