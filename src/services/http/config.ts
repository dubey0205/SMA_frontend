/**
 * Runtime configuration for the service layer.
 *
 * `useMock` is the master switch. In Phase 0 it is ON: every service returns
 * local mock data and the UI behaves exactly as before. Flipping the
 * `VITE_USE_MOCK` env var to `false` (once the backend module is ready) routes
 * that same service through real HTTP — with no change to the calling screen.
 */
export const apiConfig = {
  // The backend is versioned; all routers mount under /api/v1.
  baseUrl: import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:5000/api/v1',
  /** Default to mock unless explicitly disabled. */
  useMock: (import.meta.env.VITE_USE_MOCK ?? 'true') !== 'false',
  /** Simulated latency (ms) so mock flows feel like the network during demos. */
  mockLatencyMs: 300,
};
