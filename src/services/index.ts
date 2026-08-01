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

// Daily Attendance (Workflow 2) — served by the real backend, not mocks.
export { attendanceService, ATTENDANCE_STATUS_LABEL } from './attendance.service';
export type {
  AttendanceStatus, AttendanceMark, AttendanceSession, SessionState,
  TodaySessionRow, TodayView, MarkInput,
} from './attendance.service';

// Fee Relationship (Workflow 3) — relationship-first, served by the real backend.
export { feeService, POSTURE_LABEL } from './fee.service';
export type {
  RelationshipState, ConcessionType, FeeRelationship, FeePayment,
  Worklist, ProposeConcessionInput,
} from './fee.service';

// Student Development (Workflow 4) — growth & support, served by the real backend.
export { developmentService, STATE_LABEL, INTERVENTION_LABEL } from './development.service';
export type {
  CaseState, SupportDimension, InterventionType, ReviewOutcome,
  DevelopmentCase, NeedsSupport, Worklist as DevWorklist, StudentProfile, GrowthEntry, OpenCaseInput,
} from './development.service';

// Attention dashboard — backend-computed, frontend only renders.
export { attentionService } from './attention.service';
export type { AttentionView, AttentionCard, AttentionItem, AttentionActivity, Urgency } from './attention.service';
export { authToken } from './http/authToken';
