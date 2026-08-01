import { apiClient } from './http/apiClient';
import type { ApiEnvelope } from './http/types';
import type { TenantContext } from '../shared/types/tenant';

/**
 * FeeService — the ONLY way the UI talks to the Fee Relationship workflow
 * (Workflow 3). Relationship-first, not collections: each method is one
 * friction-reducing decision. Served by the real backend, no mock branch.
 */

export type RelationshipState = 'AWAITING' | 'REMINDER' | 'FOLLOW_UP' | 'ESCALATED' | 'CONCESSION' | 'SETTLED';
export type ConcessionType = 'waiver' | 'installment_plan' | 'extension';

export const POSTURE_LABEL: Record<RelationshipState, string> = {
  AWAITING: 'Awaiting',
  REMINDER: 'Reminder sent',
  FOLLOW_UP: 'Following up',
  ESCALATED: 'With the Principal',
  CONCESSION: 'Concession in place',
  SETTLED: 'Settled',
};

export interface FeePayment {
  amount: number;
  method: string;
  reference: string;
  receiptNo: string;
  at: string;
  recordedBy: string | null;
}

export interface FeeRelationship {
  relationshipId: string;
  studentId: string;
  studentName: string;
  grade: string;
  section: string;
  guardianUserId: string;
  guardianName: string;
  term: string;
  feeAmount: number;
  waiverAmount: number;
  netAmount: number;
  paidAmount: number;
  outstanding: number;
  dueDate: string;
  overdue: boolean;
  state: RelationshipState;
  runStatus: string | null;
  allowedCommands: string[];
  reminderCount: number;
  lastReminderAt: string | null;
  proposedConcession: { type: ConcessionType; value: number | string; note?: string; proposedBy: string; proposedAt: string } | null;
  concession: { type: ConcessionType; value: number | string; approvedBy: string; approvedAt: string; reason: string } | null;
  escalationNote: string | null;
  payments: FeePayment[];
  settleReason: string | null;
}

export interface Worklist { relationships: FeeRelationship[] }

export interface ProposeConcessionInput { type: ConcessionType; value: number | string; note?: string }
export interface PaymentInput { amount: number; method?: string; reference?: string }

class FeeService {
  private base = '/fees';

  /** The Accountant's relationship worklist — every family with its posture. */
  worklist(tenant?: TenantContext): Promise<ApiEnvelope<Worklist>> {
    return apiClient.get<Worklist>(`${this.base}/worklist`, { tenant });
  }

  /** A Guardian's own relationships (Parent portal). */
  guardianView(tenant?: TenantContext): Promise<ApiEnvelope<Worklist>> {
    return apiClient.get<Worklist>(`${this.base}/guardian`, { tenant });
  }

  getRelationship(id: string, tenant?: TenantContext): Promise<ApiEnvelope<FeeRelationship>> {
    return apiClient.get<FeeRelationship>(`${this.base}/relationships/${id}`, { tenant });
  }

  sendReminder(id: string, tenant?: TenantContext) {
    return apiClient.post<FeeRelationship>(`${this.base}/relationships/${id}/remind`, {}, { tenant });
  }

  startFollowUp(id: string, tenant?: TenantContext) {
    return apiClient.post<FeeRelationship>(`${this.base}/relationships/${id}/follow-up`, {}, { tenant });
  }

  proposeConcession(id: string, input: ProposeConcessionInput, tenant?: TenantContext) {
    return apiClient.post<FeeRelationship>(`${this.base}/relationships/${id}/propose-concession`, input, { tenant });
  }

  escalate(id: string, note: string, tenant?: TenantContext) {
    return apiClient.post<FeeRelationship>(`${this.base}/relationships/${id}/escalate`, { note }, { tenant });
  }

  /** Principal only (backend enforces `approve_concession`, BR-8). */
  approveConcession(id: string, reason: string, tenant?: TenantContext) {
    return apiClient.post<FeeRelationship>(`${this.base}/relationships/${id}/approve-concession`, { reason }, { tenant });
  }

  declineConcession(id: string, tenant?: TenantContext) {
    return apiClient.post<FeeRelationship>(`${this.base}/relationships/${id}/decline-concession`, {}, { tenant });
  }

  recordPayment(id: string, input: PaymentInput, tenant?: TenantContext) {
    return apiClient.post<FeeRelationship>(`${this.base}/relationships/${id}/payment`, input, { tenant });
  }
}

export const feeService = new FeeService();
