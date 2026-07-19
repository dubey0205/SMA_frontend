import { ApiError } from './http/apiClient';

/**
 * Turns backend failures into messages a receptionist or principal can act on.
 *
 * The backend returns a stable `meta.code` for every failure; the UI must never
 * show a raw code or a stack. Every code the admission workflow can produce is
 * mapped here, so screens only ever render friendly text.
 */
const MESSAGES: Record<string, string> = {
  // Validation
  VALIDATION_ERROR: 'Some details are missing or invalid. Please check the highlighted fields.',
  PAYMENT_AMOUNT_MISMATCH: 'The amount entered does not match the fee due. Please enter the exact amount.',
  TOKEN_PAYMENT_REQUIRED: 'A token payment is required to accept this offer.',

  // Permissions
  UNAUTHORIZED: 'Please sign in to continue.',
  FORBIDDEN: 'You do not have permission to perform this step.',

  // Workflow state
  WORKFLOW_INVALID_TRANSITION: 'This step cannot be done yet — an earlier step is still pending.',
  WORKFLOW_RUN_CLOSED: 'This admission is already closed and cannot be changed.',
  WORKFLOW_ENGINE_DISABLED: 'Admissions are temporarily unavailable. Please try again later.',

  // Business outcomes
  DUPLICATE_APPLICANT: 'An application already exists for this child in this academic year.',
  DUPLICATE_ADMISSION: 'This admission has already been completed.',
  SEAT_UNAVAILABLE: 'There are no seats left in this grade, so the offer cannot be accepted.',
  OFFER_EXPIRED: 'This offer has expired. Please contact the school office.',
  OFFER_ALREADY_EXISTS: 'An offer has already been generated for this admission.',
  OFFER_NOT_OPEN: 'This offer is no longer open.',
  ASSESSMENT_REQUIRED: 'An assessment must be completed before an offer can be generated.',
  ASSESSMENT_NOT_REQUIRED: 'This admission does not require an assessment.',
  SEAT_CAPACITY_NOT_CONFIGURED: 'Seat capacity has not been configured for this grade.',
  SECTIONS_NOT_CONFIGURED: 'Sections have not been configured for this grade.',
  ADMISSION_NOT_CONFIGURED: 'Admissions have not been configured for this school yet.',

  // Platform
  MISSING_TENANT: 'No school selected. Please reload and try again.',
  NOT_FOUND: 'We could not find that admission.',
  ROUTE_NOT_FOUND: 'We could not find that admission.',
  NETWORK_ERROR: 'Cannot reach the server. Please check your connection and try again.',
  BAD_RESPONSE: 'Something went wrong. Please try again.',
  INTERNAL_ERROR: 'Something went wrong at our end. Please try again.',
};

/** A friendly, actionable message for any admission failure. */
export function admissionErrorMessage(error: unknown): string {
  if (error instanceof ApiError) {
    if (error.code && MESSAGES[error.code]) return MESSAGES[error.code];
    if (error.status === 401) return MESSAGES.UNAUTHORIZED;
    if (error.status === 403) return MESSAGES.FORBIDDEN;
    if (error.status === 404) return MESSAGES.NOT_FOUND;
    return error.message || MESSAGES.INTERNAL_ERROR;
  }
  return MESSAGES.INTERNAL_ERROR;
}

/** Per-field validation messages, ready to attach to form inputs. */
export function fieldErrors(error: unknown): Record<string, string> {
  if (!(error instanceof ApiError) || !error.details) return {};
  return Object.fromEntries(
    Object.entries(error.details).map(([field, messages]) => [field, messages.join(' ')]),
  );
}

export { ApiError };
