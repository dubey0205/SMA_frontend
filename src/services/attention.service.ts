import { apiClient } from './http/apiClient';
import type { ApiEnvelope } from './http/types';
import type { TenantContext } from '../shared/types/tenant';

/**
 * AttentionService — "what needs my attention right now?"
 *
 * The backend computes the entire view: which cards exist, their urgency, their
 * order, and whether each requires action. The frontend **never calculates
 * workflow state** — it renders exactly what it is given. Adding a future
 * workflow (attendance, fees) surfaces here with no frontend change.
 */

export type Urgency = 'critical' | 'high' | 'normal' | 'info';

export interface AttentionItem {
  admissionId?: string;
  applicantId?: string;
  applicantName?: string;
  grade?: string;
  section?: string;
  percent?: number;
  consecutive?: number;
  outstanding?: number;
  note?: string;
  state?: string;
  waitingSince?: string | null;
  waitingDays?: number;
  expiresAt?: string | null;
  daysToExpiry?: number | null;
  awaitingPayment?: boolean;
  pending?: string[];
  command?: string;
  fromState?: string;
  code?: string;
  message?: string;
  failedAt?: string;
}

export interface AttentionCard {
  key: string;
  title: string;
  urgency: Urgency;
  actionRequired: boolean;
  count: number;
  items: AttentionItem[];
  action: string;
  emptyMessage: string;
  note?: string;
  summary?: { today: number; thisMonth: number };
  source: string;
}

export interface AttentionActivity {
  at: string;
  event: string;
  summary: string;
  admissionId?: string;
  applicantName?: string | null;
  source: string;
}

export interface AttentionView {
  generatedAt: string;
  sources: string[];
  actionRequiredTotal: number;
  cards: AttentionCard[];
  activity: AttentionActivity[];
  totals: { completedToday?: number; completedThisMonth?: number; actionRequired?: number };
}

class AttentionService {
  /** The prioritised attention view for the signed-in staff member's school. */
  getPrincipalAttention(tenant?: TenantContext): Promise<ApiEnvelope<AttentionView>> {
    return apiClient.get<AttentionView>('/attention/principal', { tenant });
  }
}

export const attentionService = new AttentionService();
