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

const NotificationContext = createContext<{
  notifications: AppNotification[];
  publish: (input: NotificationInput) => AppNotification;
  remove: (id: string) => void;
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
  return [];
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

  const value = useMemo(() => ({ notifications, publish, remove }), [notifications, publish, remove]);

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
};
