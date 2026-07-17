import { apiConfig } from '../http/config';
import { apiClient } from '../http/apiClient';
import type { ApiEnvelope } from '../http/types';
import type { TenantContext } from '../../shared/types/tenant';

/**
 * BaseService — the mock/HTTP switch point.
 *
 * Concrete services extend this and, for each operation, provide BOTH a mock
 * implementation and the real HTTP path. `resolve()` picks based on
 * `apiConfig.useMock`. This is the seam that lets us migrate the app
 * screen-by-screen: a screen keeps calling `studentService.list()`; only the
 * env flag decides whether that hits mocks or the backend.
 */
export abstract class BaseService {
  /** Simulate network latency for mock calls so demos feel real. */
  protected delay<T>(value: T): Promise<T> {
    return new Promise((resolve) => setTimeout(() => resolve(value), apiConfig.mockLatencyMs));
  }

  /** Wrap a value in the standard envelope (used by mock branches). */
  protected envelope<T>(data: T, message = 'OK', meta: ApiEnvelope<T>['meta'] = {}): ApiEnvelope<T> {
    return { success: true, message, data, meta };
  }

  /**
   * Choose mock vs HTTP. `mock` is a thunk returning the enveloped mock data;
   * `http` performs the real call. Behaviour is identical to the caller.
   */
  protected resolve<T>(mock: () => Promise<ApiEnvelope<T>>, http: () => Promise<ApiEnvelope<T>>): Promise<ApiEnvelope<T>> {
    return apiConfig.useMock ? mock() : http();
  }

  protected get client() {
    return apiClient;
  }
}

export type { TenantContext };
