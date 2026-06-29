import React from 'react';
import {
  People,
  Person,
  School,
  Class,
  Book,
  CalendarToday,
  Analytics,
  Badge,
  Receipt,
  LibraryBooks,
  MenuBook,
  Quiz,
  NotificationsActive,
  Security,
  Settings,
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
 */
export const ADMIN_NAV_CATALOG: AdminNavEntry[] = [
  {
    id: 'users',
    title: 'User Management',
    path: '/users',
    icon: <People />,
    children: [
      { title: 'All Users', path: '/users', icon: <People /> },
      { title: 'Students', path: '/students', icon: <Person /> },
      { title: 'Teachers', path: '/teachers', icon: <School /> },
    ],
  },
  {
    id: 'school',
    title: 'School Management',
    path: '/school',
    icon: <School />,
    children: [
      { title: 'Classes', path: '/school/classes', icon: <Class /> },
      { title: 'Subjects', path: '/school/subjects', icon: <Book /> },
      { title: 'Schedule', path: '/school/schedule', icon: <CalendarToday /> },
    ],
  },
  { id: 'analytics', title: 'Analytics', path: '/analytics', icon: <Analytics /> },
  {
    id: 'hr',
    title: 'Human Resources',
    path: '/hr',
    icon: <Badge />,
    children: [
      { title: 'HR Dashboard', path: '/hr', icon: <Badge /> },
      { title: 'Employees', path: '/hr/employees', icon: <People /> },
    ],
  },
  { id: 'fees', title: 'Fee Management', path: '/fees', icon: <Receipt /> },
  { id: 'library', title: 'Library', path: '/library', icon: <LibraryBooks /> },
  { id: 'pyq', title: 'Question Papers', path: '/pyq', icon: <MenuBook /> },
  { id: 'mocktests', title: 'Mock Tests', path: '/mock-tests', icon: <Quiz /> },
  { id: 'notifications', title: 'Notifications', path: '/notifications', icon: <NotificationsActive /> },
  { id: 'permissions', title: 'Permissions', path: '/permissions', icon: <Security /> },
  { id: 'settings', title: 'System Settings', path: '/settings', icon: <Settings /> },
];

/** Limited starting set so the admin sidebar isn't cluttered. */
export const ADMIN_NAV_DEFAULT_IDS = ['users', 'analytics', 'settings'];

export const ADMIN_NAV_STORAGE_KEY = 'vidyahive_admin_nav';
