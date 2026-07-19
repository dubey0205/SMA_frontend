import { apiConfig } from './config';
import type { ApiEnvelope } from './types';
import { authToken } from './authToken';
import { DEMO_TENANT, tenantHeaders, type TenantContext } from '../../shared/types/tenant';

/**
 * Thin typed HTTP client. Attaches tenant headers to every request and unwraps
 * the standard `{ success, message, data, meta }` envelope.
 *
 * NOT used by any screen during Phase 0 (services run in mock mode). It exists
 * so that when `useMock` is flipped off, services have a ready, typed transport.
 */
export class ApiError extends Error {
  code?: string;
  status: number;
  /** Per-field validation messages, when the backend supplies them. */
  details?: Record<string, string[]>;
  constructor(message: string, status: number, code?: string, details?: Record<string, string[]>) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

async function request<T>(
  method: string,
  path: string,
  opts: { body?: unknown; tenant?: TenantContext; query?: Record<string, unknown> } = {},
): Promise<ApiEnvelope<T>> {
  const tenant = opts.tenant ?? DEMO_TENANT;
  const url = new URL(`${apiConfig.baseUrl}${path}`);
  if (opts.query) {
    for (const [k, v] of Object.entries(opts.query)) {
      if (v !== undefined && v !== null) url.searchParams.set(k, String(v));
    }
  }

  const token = authToken.get();
  let res: Response;
  try {
    res = await fetch(url.toString(), {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...tenantHeaders(tenant),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: opts.body ? JSON.stringify(opts.body) : undefined,
    });
  } catch {
    // Network/CORS failure — the server is unreachable.
    throw new ApiError('Cannot reach the server. Please check your connection.', 0, 'NETWORK_ERROR');
  }

  let envelope: ApiEnvelope<T>;
  try {
    envelope = (await res.json()) as ApiEnvelope<T>;
  } catch {
    throw new ApiError('The server returned an unreadable response.', res.status, 'BAD_RESPONSE');
  }

  if (!res.ok || !envelope.success) {
    throw new ApiError(
      envelope.message || 'Request failed',
      res.status,
      envelope.meta?.code as string | undefined,
      envelope.meta?.details as Record<string, string[]> | undefined,
    );
  }
  return envelope;
}

export const apiClient = {
  get: <T>(path: string, opts?: { tenant?: TenantContext; query?: Record<string, unknown> }) =>
    request<T>('GET', path, opts),
  post: <T>(path: string, body: unknown, opts?: { tenant?: TenantContext }) =>
    request<T>('POST', path, { ...opts, body }),
  put: <T>(path: string, body: unknown, opts?: { tenant?: TenantContext }) =>
    request<T>('PUT', path, { ...opts, body }),
};
