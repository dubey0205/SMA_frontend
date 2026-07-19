import { apiClient } from './http/apiClient';
import type { ApiEnvelope } from './http/types';
import type { TenantContext } from '../shared/types/tenant';

/**
 * AdmissionService — the ONLY way the UI talks to the admission workflow.
 *
 * Unlike the other services, this one has **no mock branch**: admission is now
 * served by the real backend (every other feature stays on mock data). Each
 * method dispatches one workflow command; the backend workflow engine decides
 * whether that command is legal, so the UI never has to know the sequence — it
 * simply reflects the state the backend returns.
 *
 * Components must never call fetch directly; they use this class.
 */

/** Workflow states, mirroring the backend state machine. */
export type AdmissionState =
  | 'ENQUIRY'
  | 'APPLICATION_SUBMITTED'
  | 'ASSESSMENT_SCHEDULED'
  | 'ASSESSMENT_COMPLETED'
  | 'OFFERED'
  | 'OFFER_ACCEPTED'
  | 'PAYMENT_RECEIVED'
  | 'COMPLETED'
  | 'OFFER_EXPIRED'
  | 'REJECTED';

export type GuardianRelationship = 'mother' | 'father' | 'grandparent' | 'legal_guardian' | 'other';

export interface CreateEnquiryInput {
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gradeApplyingFor: string;
  guardianFirstName: string;
  guardianLastName: string;
  guardianEmail: string;
  guardianPhone?: string;
  guardianRelationship: GuardianRelationship;
  source?: string;
}

export interface EnquiryCreated {
  admissionId: string;
  applicantId: string;
  assessmentRequired: boolean;
  state: AdmissionState;
}

export interface OfferGenerated {
  offerId: string;
  expiresAt: string;
  tokenAmount: number;
  state: AdmissionState;
}

export interface OfferAccepted {
  seatReservationId: string;
  admissionFeeAmount: number;
  state: AdmissionState;
}

export interface AdmissionCompleted {
  studentId: string;
  admissionNumber: string;
  classAllocation: { grade: string; section: string };
  guardianUserId: string;
  firstDayReady: boolean;
  state: AdmissionState;
}

export interface AdmissionStatus {
  admissionId: string;
  state: AdmissionState;
  runStatus: string | null;
  /** What the workflow will accept next — the UI enables actions from this. */
  allowedCommands: string[];
  assessmentRequired: boolean;
  studentId: string | null;
  admissionNumber: string | null;
}

export interface TimelineEntry {
  at: string;
  event: string;
  summary: string;
  actorId: string | null;
}

export interface AdmissionTimeline {
  id: string;
  admissionId: string;
  entries: TimelineEntry[];
}

export interface PaymentInput {
  amount: number;
  reference: string;
}

class AdmissionService {
  private base = '/admission';

  /** Step 1 — Enquiry (guardian self-service). */
  createEnquiry(input: CreateEnquiryInput, tenant?: TenantContext): Promise<ApiEnvelope<EnquiryCreated>> {
    return apiClient.post<EnquiryCreated>(`${this.base}/enquiries`, input, { tenant });
  }

  /** Step 2 — Application, with the documents supplied. */
  submitApplication(admissionId: string, documents: string[], tenant?: TenantContext) {
    return apiClient.post<{ state: AdmissionState; assessmentRequired: boolean }>(
      `${this.base}/${admissionId}/application`, { documents }, { tenant },
    );
  }

  /** Step 3a — Schedule the assessment (staff). */
  scheduleAssessment(admissionId: string, scheduledAt: string, tenant?: TenantContext) {
    return apiClient.post<{ state: AdmissionState }>(
      `${this.base}/${admissionId}/assessment/schedule`, { scheduledAt }, { tenant },
    );
  }

  /** Step 3b — Record the assessment outcome (staff judgement). */
  evaluateAssessment(
    admissionId: string,
    outcome: 'recommended' | 'not_recommended' | 'hold',
    score?: number,
    tenant?: TenantContext,
  ) {
    return apiClient.post<{ state: AdmissionState }>(
      `${this.base}/${admissionId}/assessment/evaluate`, { outcome, score }, { tenant },
    );
  }

  /** Step 4 — Generate the offer (staff decision). */
  generateOffer(admissionId: string, tenant?: TenantContext): Promise<ApiEnvelope<OfferGenerated>> {
    return apiClient.post<OfferGenerated>(`${this.base}/${admissionId}/offer`, {}, { tenant });
  }

  /**
   * Step 5 — Accept the offer. The token payment accompanies acceptance and is
   * what reserves the seat; an offer alone reserves nothing.
   */
  acceptOffer(
    admissionId: string,
    tokenPayment?: PaymentInput,
    tenant?: TenantContext,
  ): Promise<ApiEnvelope<OfferAccepted>> {
    return apiClient.post<OfferAccepted>(
      `${this.base}/${admissionId}/offer/accept`, tokenPayment ? { tokenPayment } : {}, { tenant },
    );
  }

  /** Step 6 — Record the admission fee (staff). */
  receivePayment(admissionId: string, payment: PaymentInput, tenant?: TenantContext) {
    return apiClient.post<{ state: AdmissionState }>(
      `${this.base}/${admissionId}/payment`, payment, { tenant },
    );
  }

  /** Step 7 — Complete: creates the Student, guardian account and class allocation. */
  completeAdmission(admissionId: string, tenant?: TenantContext): Promise<ApiEnvelope<AdmissionCompleted>> {
    return apiClient.post<AdmissionCompleted>(`${this.base}/${admissionId}/complete`, {}, { tenant });
  }

  /** Where the journey stands, and what may happen next. */
  getStatus(admissionId: string, tenant?: TenantContext): Promise<ApiEnvelope<AdmissionStatus>> {
    return apiClient.get<AdmissionStatus>(`${this.base}/${admissionId}/status`, { tenant });
  }

  /** The Admission Timeline. */
  getTimeline(admissionId: string, tenant?: TenantContext): Promise<ApiEnvelope<AdmissionTimeline>> {
    return apiClient.get<AdmissionTimeline>(`${this.base}/${admissionId}/timeline`, { tenant });
  }
}

export const admissionService = new AdmissionService();
