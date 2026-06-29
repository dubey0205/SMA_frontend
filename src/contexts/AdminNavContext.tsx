import React, { createContext, useContext, useState, useCallback, useEffect, useMemo } from 'react';
import type { ReactNode } from 'react';
import { ADMIN_NAV_DEFAULT_IDS, ADMIN_NAV_STORAGE_KEY } from '../config/adminNav';

interface AdminNavContextType {
  enabledIds: string[];
  isEnabled: (id: string) => boolean;
  enable: (id: string) => void;
  disable: (id: string) => void;
  toggle: (id: string) => void;
  reset: () => void;
}

const AdminNavContext = createContext<AdminNavContextType | undefined>(undefined);

export const useAdminNav = () => {
  const ctx = useContext(AdminNavContext);
  if (!ctx) throw new Error('useAdminNav must be used within an AdminNavProvider');
  return ctx;
};

const load = (): string[] => {
  try {
    const raw = localStorage.getItem(ADMIN_NAV_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    /* ignore */
  }
  return ADMIN_NAV_DEFAULT_IDS;
};

export const AdminNavProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [enabledIds, setEnabledIds] = useState<string[]>(load);

  useEffect(() => {
    try {
      localStorage.setItem(ADMIN_NAV_STORAGE_KEY, JSON.stringify(enabledIds));
    } catch {
      /* ignore */
    }
  }, [enabledIds]);

  const isEnabled = useCallback((id: string) => enabledIds.includes(id), [enabledIds]);
  const enable = useCallback((id: string) => setEnabledIds((prev) => (prev.includes(id) ? prev : [...prev, id])), []);
  const disable = useCallback((id: string) => setEnabledIds((prev) => prev.filter((x) => x !== id)), []);
  const toggle = useCallback(
    (id: string) => setEnabledIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id])),
    [],
  );
  const reset = useCallback(() => setEnabledIds(ADMIN_NAV_DEFAULT_IDS), []);

  const value = useMemo(
    () => ({ enabledIds, isEnabled, enable, disable, toggle, reset }),
    [enabledIds, isEnabled, enable, disable, toggle, reset],
  );

  return <AdminNavContext.Provider value={value}>{children}</AdminNavContext.Provider>;
};
