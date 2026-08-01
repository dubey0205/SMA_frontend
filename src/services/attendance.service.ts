import { apiClient } from './http/apiClient';
import type { ApiEnvelope } from './http/types';
import type { TenantContext } from '../shared/types/tenant';

/**
 * AttendanceService — the ONLY way the UI talks to the Daily Attendance workflow
 * (Workflow 2). Like admission, it has no mock branch: attendance is served by
 * the real backend. Each method dispatches one workflow command; the backend
 * decides what is legal, so the UI simply reflects the state it is given.
 */

export type AttendanceStatus = 'present' | 'absent' | 'late' | 'excused';

export const ATTENDANCE_STATUS_LABEL: Record<AttendanceStatus, string> = {
  present: 'Present',
  absent: 'Absent',
  late: 'Late',
  excused: 'Excused',
};

export interface AttendanceMark {
  studentId: string;
  studentName: string;
  rollNo: number;
  status: AttendanceStatus | null;
  note?: string | null;
  leaveId?: string | null;
  markedBy?: string | null;
  markedAt?: string | null;
}

export type SessionState = 'OPEN' | 'SUBMITTED';

export interface AttendanceSession {
  sessionId: string;
  sectionId: string;
  grade: string;
  section: string;
  date: string;
  sessionKey: string;
  sessionLabel: string;
  state: SessionState;
  runStatus: string | null;
  allowedCommands: string[];
  submittedBy: string | null;
  submittedAt: string | null;
  marks: AttendanceMark[];
  /** Present on the response to a command (mark/submit). */
  result?: {
    tally?: Partial<Record<AttendanceStatus, number>>;
    absent?: number;
    markedCount?: number;
    total?: number;
    newlyAtRisk?: Array<{ studentName: string; percent: number }>;
  };
}

export interface TodaySessionRow {
  sectionId: string;
  grade: string;
  section: string;
  date: string;
  sessionKey: string;
  sessionId: string | null;
  state: 'NOT_STARTED' | SessionState;
}

export interface TodayView {
  date: string;
  sessions: TodaySessionRow[];
}

export interface MarkInput {
  studentId: string;
  status: AttendanceStatus;
  note?: string;
}

class AttendanceService {
  private base = '/attendance';

  /** The sections due today with their register status (the Teacher's day). */
  today(tenant?: TenantContext): Promise<ApiEnvelope<TodayView>> {
    return apiClient.get<TodayView>(`${this.base}/today`, { tenant });
  }

  /** Open (or resume) the due Session for a Section — roster pre-loaded. */
  openSession(sectionId: string, tenant?: TenantContext): Promise<ApiEnvelope<AttendanceSession>> {
    return apiClient.post<AttendanceSession>(`${this.base}/sessions/open`, { sectionId }, { tenant });
  }

  /** Record marks (repeatable while the session is open). */
  mark(sessionId: string, marks: MarkInput[], tenant?: TenantContext): Promise<ApiEnvelope<AttendanceSession>> {
    return apiClient.post<AttendanceSession>(`${this.base}/sessions/${sessionId}/mark`, { marks }, { tenant });
  }

  /** Submit the session — blocked until every student is marked. */
  submit(sessionId: string, tenant?: TenantContext): Promise<ApiEnvelope<AttendanceSession>> {
    return apiClient.post<AttendanceSession>(`${this.base}/sessions/${sessionId}/submit`, {}, { tenant });
  }

  /** Read a register: state, roster + marks, and what may happen next. */
  getSession(sessionId: string, tenant?: TenantContext): Promise<ApiEnvelope<AttendanceSession>> {
    return apiClient.get<AttendanceSession>(`${this.base}/sessions/${sessionId}`, { tenant });
  }
}

export const attendanceService = new AttendanceService();
