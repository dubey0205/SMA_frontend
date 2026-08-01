import { apiClient } from './http/apiClient';
import type { ApiEnvelope } from './http/types';
import type { TenantContext } from '../shared/types/tenant';

/**
 * DevelopmentService — the ONLY way the UI talks to the Student Development
 * workflow (Workflow 4). Growth-first, not marks: the platform recommends
 * interventions; humans decide. Served by the real backend.
 */

export type CaseState = 'IDENTIFIED' | 'PLAN_PROPOSED' | 'ACTIVE' | 'REVIEW' | 'IMPROVED' | 'CLOSED';
export type SupportDimension = 'attendance' | 'academic' | 'participation' | 'behaviour' | 'welfare' | 'fees';
export type InterventionType = 'parent_discussion' | 'extra_class' | 'practice_work' | 'peer_mentoring' | 'counsellor_discussion' | 'teacher_observation' | 'attendance_watch';
export type ReviewOutcome = 'improved' | 'partial' | 'no_change';

export const STATE_LABEL: Record<CaseState, string> = {
  IDENTIFIED: 'Support identified',
  PLAN_PROPOSED: 'Awaiting approval',
  ACTIVE: 'Plan active',
  REVIEW: 'In review',
  IMPROVED: 'Improving',
  CLOSED: 'Closed',
};

export const INTERVENTION_LABEL: Record<InterventionType, string> = {
  parent_discussion: 'Parent discussion',
  extra_class: 'Extra class (remedial)',
  practice_work: 'Practice work',
  peer_mentoring: 'Peer mentoring',
  counsellor_discussion: 'Counsellor discussion',
  teacher_observation: 'Teacher observation',
  attendance_watch: 'Attendance watch',
};

export interface CasePlan { type: InterventionType; owner: string; steps: string; reviewDate: string; proposedBy: string }
export interface CaseReview { at: string; outcome: ReviewOutcome; note: string; by: string }

export interface DevelopmentCase {
  caseId: string;
  studentId: string;
  studentName: string;
  grade: string;
  section: string;
  dimension: SupportDimension;
  concern: string;
  evidence: Array<{ kind: string; detail: string }>;
  state: CaseState;
  allowedCommands: string[];
  recommendations: InterventionType[];
  plan: CasePlan | null;
  approvedBy: string | null;
  reviews: CaseReview[];
  recognition: { note: string; at: string; by: string } | null;
  notes: Array<{ at: string; note: string; by: string }>;
  closeReason: string | null;
  openedAt: string;
  recommendationsAtOpen?: InterventionType[];
}

export interface NeedsSupport {
  studentId: string; studentName: string; grade: string; section: string;
  flagId: string; dimension: SupportDimension; percent: number; threshold: number;
}

export interface Worklist { needsSupport: NeedsSupport[]; cases: DevelopmentCase[] }

export interface GrowthEntry { at: string; event: string; summary: string; kind: 'concern' | 'action' | 'progress' | 'recognition'; actorId: string | null }
export interface StudentProfile {
  studentId: string; studentName: string; grade: string | null; section: string | null;
  signals: { attendanceAtRisk: { percent: number; threshold: number } | null };
  strengths: Array<{ note: string; category: string; at: string }>;
  areasToGrow: Array<{ note: string; category: string; at: string }>;
  observations: Array<{ id: string; category: string; note: string; sentiment: string; at: string }>;
  cases: Array<{ id: string; dimension: string; concern: string; state: CaseState; plan: CasePlan | null; recognition: unknown; openedAt: string }>;
  timeline: GrowthEntry[];
}

export interface OpenCaseInput {
  studentId: string; studentName: string; grade?: string; section?: string;
  dimension: SupportDimension; concern: string; linkedFlagId?: string;
}

class DevelopmentService {
  private base = '/development';

  worklist(tenant?: TenantContext): Promise<ApiEnvelope<Worklist>> {
    return apiClient.get<Worklist>(`${this.base}/worklist`, { tenant });
  }
  getCase(id: string, tenant?: TenantContext) {
    return apiClient.get<DevelopmentCase>(`${this.base}/cases/${id}`, { tenant });
  }
  studentProfile(studentId: string, tenant?: TenantContext): Promise<ApiEnvelope<StudentProfile>> {
    return apiClient.get<StudentProfile>(`${this.base}/students/${studentId}/profile`, { tenant });
  }
  openCase(input: OpenCaseInput, tenant?: TenantContext) {
    return apiClient.post<DevelopmentCase>(`${this.base}/cases`, input, { tenant });
  }
  proposePlan(id: string, plan: { type: InterventionType; owner?: string; steps?: string; reviewInDays?: number }, tenant?: TenantContext) {
    return apiClient.post<DevelopmentCase>(`${this.base}/cases/${id}/plan`, plan, { tenant });
  }
  approve(id: string, tenant?: TenantContext) {
    return apiClient.post<DevelopmentCase>(`${this.base}/cases/${id}/approve`, {}, { tenant });
  }
  reject(id: string, reason: string, tenant?: TenantContext) {
    return apiClient.post<DevelopmentCase>(`${this.base}/cases/${id}/reject`, { reason }, { tenant });
  }
  addNote(id: string, note: string, tenant?: TenantContext) {
    return apiClient.post<DevelopmentCase>(`${this.base}/cases/${id}/note`, { note }, { tenant });
  }
  review(id: string, outcome: ReviewOutcome, note: string, tenant?: TenantContext) {
    return apiClient.post<DevelopmentCase>(`${this.base}/cases/${id}/review`, { outcome, note }, { tenant });
  }
  recognise(id: string, note: string, tenant?: TenantContext) {
    return apiClient.post<DevelopmentCase>(`${this.base}/cases/${id}/recognise`, { note }, { tenant });
  }
  escalate(id: string, note: string, tenant?: TenantContext) {
    return apiClient.post<DevelopmentCase>(`${this.base}/cases/${id}/escalate`, { note }, { tenant });
  }
  close(id: string, reason: string, tenant?: TenantContext) {
    return apiClient.post<DevelopmentCase>(`${this.base}/cases/${id}/close`, { reason }, { tenant });
  }
}

export const developmentService = new DevelopmentService();
