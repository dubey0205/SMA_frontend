/**
 * The API response envelope — mirrors the backend's
 * `shared/http/ApiResponse.js` exactly. Every service resolves to this shape,
 * so the UI has one contract to depend on whether data comes from mocks (now)
 * or the real API (later).
 */

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

export interface ResponseMeta {
  pagination?: Pagination;
  code?: string;
  [key: string]: unknown;
}

export interface ApiEnvelope<T> {
  success: boolean;
  message: string;
  data: T;
  meta: ResponseMeta;
}

/** Query params common to list endpoints. */
export interface ListQuery {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
  [key: string]: unknown;
}
