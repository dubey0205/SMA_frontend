/**
 * Service layer barrel.
 *
 * Screens import services from here (`import { studentService } from '@/services'`
 * or a relative path). The UI never talks to `fetch`/mock data directly — it
 * goes through a service, which owns the mock/HTTP decision. This is the seam
 * that removes business/data concerns from components.
 *
 * Add one service per feature as modules are migrated (Phase 2+).
 */
export { studentService } from './students.service';
export type { StudentDTO } from './students.service';
export type { ApiEnvelope, ListQuery, Pagination, ResponseMeta } from './http/types';
export { apiConfig } from './http/config';

// Admission (Workflow 1) — served by the real backend, not mocks.
export { admissionService } from './admission.service';
export type {
  AdmissionState, AdmissionStatus, AdmissionTimeline, TimelineEntry,
  CreateEnquiryInput, EnquiryCreated, OfferGenerated, OfferAccepted,
  AdmissionCompleted, PaymentInput, GuardianRelationship,
} from './admission.service';
export { admissionErrorMessage, fieldErrors, ApiError } from './admission.errors';

// Attention dashboard — backend-computed, frontend only renders.
export { attentionService } from './attention.service';
export type { AttentionView, AttentionCard, AttentionItem, AttentionActivity, Urgency } from './attention.service';
export { authToken } from './http/authToken';
