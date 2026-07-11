import React, { createContext, useContext, useState, useCallback, useEffect, useMemo } from 'react';
import type { ReactNode } from 'react';

export type NotificationType = 'Event' | 'Exam' | 'PTM' | 'Holiday' | 'Activity' | 'Announcement';
export type NotificationPriority = 'low' | 'normal' | 'high';
export type AudienceGroup = 'Students' | 'Parents' | 'Teachers';

export interface DeliveryStats {
  recipients: number;
  students: number;
  parents: number;
  teachers: number;
  sent: number;
  delivered: number;
  read: number;
  failed: number;
}

export interface NotificationInput {
  title: string;
  description: string;
  type: NotificationType;
  priority: NotificationPriority;
  audience: AudienceGroup[];
  classes: string[]; // empty = all classes
  teacherInvolved: boolean;
  teacherIds: string[];
}

export interface AppNotification extends NotificationInput {
  id: string;
  createdAt: string;
  stats: DeliveryStats;
}

// Mock population used to estimate recipients.
const STUDENTS_PER_CLASS = 38;
const TOTAL_CLASSES = 7; // Grade 6–12
const TOTAL_TEACHERS = 89;

/** Estimate the audience size for a notification config (used both pre- and post-publish). */
export const estimateAudience = (input: Pick<NotificationInput, 'audience' | 'classes' | 'teacherInvolved' | 'teacherIds'>) => {
  const classCount = input.classes.length > 0 ? input.classes.length : TOTAL_CLASSES;
  const studentsBase = classCount * STUDENTS_PER_CLASS;
  const students = input.audience.includes('Students') ? studentsBase : 0;
  const parents = input.audience.includes('Parents') ? studentsBase : 0;
  let teachers = 0;
  if (input.audience.includes('Teachers')) {
    teachers = input.classes.length > 0 ? input.classes.length * 4 : TOTAL_TEACHERS;
  }
  if (input.teacherInvolved && input.teacherIds.length > 0) {
    teachers = Math.max(teachers, input.teacherIds.length);
  }
  return { students, parents, teachers, recipients: students + parents + teachers };
};

const STORAGE_KEY = 'vidyahive_notifications';

// Map an app role to the audience group it belongs to (for the recipient feed).
// Management roles (admin/principal/accountant/librarian) see everything.
const roleAudience: Record<string, AudienceGroup | 'ALL'> = {
  student: 'Students',
  parent: 'Parents',
  teacher: 'Teachers',
  admin: 'ALL',
  principal: 'ALL',
  accountant: 'ALL',
  librarian: 'ALL',
};

// Seed announcements so the bell + Notifications page + dashboard feeds are
// never empty during a demo, and reconcile (all read the same store).
const seedNotifications: AppNotification[] = [
  {
    id: 'ntf-seed-1',
    title: 'Parent–Teacher Meeting',
    description: 'PTM for Grades 6–10 this Saturday, 10:00 AM in the main hall.',
    type: 'PTM',
    priority: 'high',
    audience: ['Parents', 'Teachers'],
    classes: [],
    teacherInvolved: true,
    teacherIds: [],
    createdAt: '2026-07-09T09:00:00.000Z',
    stats: { recipients: 320, students: 0, parents: 240, teachers: 80, sent: 320, delivered: 307, read: 215, failed: 13 },
  },
  {
    id: 'ntf-seed-2',
    title: 'Mid-term Exam Schedule Released',
    description: 'Mid-term examinations begin 21 July. Check the timetable for details.',
    type: 'Exam',
    priority: 'high',
    audience: ['Students', 'Parents'],
    classes: [],
    teacherInvolved: false,
    teacherIds: [],
    createdAt: '2026-07-08T11:30:00.000Z',
    stats: { recipients: 500, students: 266, parents: 266, teachers: 0, sent: 532, delivered: 511, read: 358, failed: 21 },
  },
  {
    id: 'ntf-seed-3',
    title: 'Independence Day Holiday',
    description: 'The school will remain closed on 15 August for Independence Day.',
    type: 'Holiday',
    priority: 'normal',
    audience: ['Students', 'Parents', 'Teachers'],
    classes: [],
    teacherInvolved: false,
    teacherIds: [],
    createdAt: '2026-07-05T08:00:00.000Z',
    stats: { recipients: 621, students: 266, parents: 266, teachers: 89, sent: 621, delivered: 596, read: 417, failed: 25 },
  },
];

const NotificationContext = createContext<{
  notifications: AppNotification[];
  publish: (input: NotificationInput) => AppNotification;
  remove: (id: string) => void;
  /** Notifications visible to a given role (audience-filtered; management sees all). */
  feedFor: (role: string) => AppNotification[];
} | undefined>(undefined);

export const useNotifications = () => {
  const ctx = useContext(NotificationContext);
  if (!ctx) throw new Error('useNotifications must be used within a NotificationProvider');
  return ctx;
};

const load = (): AppNotification[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw) as AppNotification[];
  } catch { /* ignore */ }
  return seedNotifications;
};

export const NotificationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [notifications, setNotifications] = useState<AppNotification[]>(load);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(notifications)); } catch { /* ignore */ }
  }, [notifications]);

  const publish = useCallback((input: NotificationInput): AppNotification => {
    const audience = estimateAudience(input);
    // Simulate delivery: ~96% delivered, ~70% of delivered read, remainder failed.
    const sent = audience.recipients;
    const delivered = Math.round(sent * 0.96);
    const failed = sent - delivered;
    const read = Math.round(delivered * 0.7);
    const notification: AppNotification = {
      ...input,
      id: `ntf-${Date.now()}`,
      createdAt: new Date().toISOString(),
      stats: { ...audience, sent, delivered, read, failed },
    };
    setNotifications((prev) => [notification, ...prev]);
    return notification;
  }, []);

  const remove = useCallback((id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  }, []);

  const feedFor = useCallback((role: string): AppNotification[] => {
    const group = roleAudience[role] ?? 'ALL';
    if (group === 'ALL') return notifications;
    return notifications.filter((n) => n.audience.includes(group));
  }, [notifications]);

  const value = useMemo(() => ({ notifications, publish, remove, feedFor }), [notifications, publish, remove, feedFor]);

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
};
