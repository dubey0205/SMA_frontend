import React from 'react';
import {
  Add,
  Person,
  School,
  Class,
  Book,
  CalendarToday,
  Assessment,
  Payment,
  People,
  Analytics,
  Settings,
  Message,
  Description,
  Receipt,
  LibraryBooks,
  EventNote,
  Security,
} from '@mui/icons-material';

export interface QuickAction {
  id: string;
  label: string;
  icon: string; // key into QUICK_ACTION_ICONS
  route: string;
}

/** Icons an admin can choose from for a quick action. */
export const QUICK_ACTION_ICONS: Record<string, React.ReactNode> = {
  Add: <Add />,
  Person: <Person />,
  School: <School />,
  Class: <Class />,
  Book: <Book />,
  CalendarToday: <CalendarToday />,
  Assessment: <Assessment />,
  Payment: <Payment />,
  People: <People />,
  Analytics: <Analytics />,
  Settings: <Settings />,
  Message: <Message />,
  Description: <Description />,
  Receipt: <Receipt />,
  LibraryBooks: <LibraryBooks />,
  EventNote: <EventNote />,
  Security: <Security />,
};

export const getQuickActionIcon = (key: string): React.ReactNode =>
  QUICK_ACTION_ICONS[key] ?? <Add />;

/** Routes an admin quick action can point at. */
export const QUICK_ACTION_ROUTES: { label: string; path: string }[] = [
  { label: 'Dashboard', path: '/dashboard' },
  { label: 'User Management', path: '/users' },
  { label: 'Students', path: '/students' },
  { label: 'Teachers', path: '/teachers' },
  { label: 'Analytics', path: '/analytics' },
  { label: 'School — Classes', path: '/school/classes' },
  { label: 'School — Subjects', path: '/school/subjects' },
  { label: 'School — Schedule', path: '/school/schedule' },
  { label: 'Fee Management', path: '/fees' },
  { label: 'Library', path: '/library' },
  { label: 'Permission Matrix', path: '/permissions' },
  { label: 'Settings', path: '/settings' },
];

export const DEFAULT_QUICK_ACTIONS: QuickAction[] = [
  { id: 'qa-1', label: 'Add Student', icon: 'Person', route: '/students' },
  { id: 'qa-2', label: 'Create Class', icon: 'Class', route: '/school/classes' },
  { id: 'qa-3', label: 'Schedule Exam', icon: 'CalendarToday', route: '/school/schedule' },
  { id: 'qa-4', label: 'View Analytics', icon: 'Analytics', route: '/analytics' },
];

export const QUICK_ACTIONS_STORAGE_KEY = 'vidyahive_quick_actions';
