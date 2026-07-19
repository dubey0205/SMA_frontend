/**
 * Backend session token store.
 *
 * The platform issues a bearer token on sign-in; staff workflow calls require it.
 * Kept in one place so no component ever handles tokens directly, and so the
 * api client can attach it to every request.
 *
 * NOTE: the app's existing auth is still mock (it issues a local placeholder
 * token). Until real sign-in is connected, this store is populated only by
 * whatever obtains a genuine backend token.
 */
const STORAGE_KEY = 'vh_backend_token';

let inMemoryToken: string | null = null;

export const authToken = {
  get(): string | null {
    if (inMemoryToken) return inMemoryToken;
    try {
      inMemoryToken = localStorage.getItem(STORAGE_KEY);
    } catch {
      inMemoryToken = null;
    }
    return inMemoryToken;
  },

  set(token: string): void {
    inMemoryToken = token;
    try {
      localStorage.setItem(STORAGE_KEY, token);
    } catch {
      /* storage unavailable — in-memory only */
    }
  },

  clear(): void {
    inMemoryToken = null;
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
  },
};
