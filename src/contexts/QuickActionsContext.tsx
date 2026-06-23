import React, { createContext, useContext, useState, useCallback, useEffect, useMemo } from 'react';
import type { ReactNode } from 'react';
import {
  DEFAULT_QUICK_ACTIONS,
  QUICK_ACTIONS_STORAGE_KEY,
  type QuickAction,
} from '../config/quickActions';

interface QuickActionsContextType {
  actions: QuickAction[];
  addAction: (action: Omit<QuickAction, 'id'>) => void;
  updateAction: (id: string, updates: Partial<Omit<QuickAction, 'id'>>) => void;
  removeAction: (id: string) => void;
  moveAction: (id: string, direction: 'up' | 'down') => void;
  resetActions: () => void;
}

const QuickActionsContext = createContext<QuickActionsContextType | undefined>(undefined);

export const useQuickActions = () => {
  const ctx = useContext(QuickActionsContext);
  if (!ctx) throw new Error('useQuickActions must be used within a QuickActionsProvider');
  return ctx;
};

const load = (): QuickAction[] => {
  try {
    const raw = localStorage.getItem(QUICK_ACTIONS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    /* ignore malformed storage */
  }
  return DEFAULT_QUICK_ACTIONS;
};

export const QuickActionsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [actions, setActions] = useState<QuickAction[]>(load);

  // Persist on every change.
  useEffect(() => {
    try {
      localStorage.setItem(QUICK_ACTIONS_STORAGE_KEY, JSON.stringify(actions));
    } catch {
      /* ignore quota errors */
    }
  }, [actions]);

  const addAction = useCallback((action: Omit<QuickAction, 'id'>) => {
    setActions((prev) => [...prev, { ...action, id: `qa-${Date.now()}` }]);
  }, []);

  const updateAction = useCallback((id: string, updates: Partial<Omit<QuickAction, 'id'>>) => {
    setActions((prev) => prev.map((a) => (a.id === id ? { ...a, ...updates } : a)));
  }, []);

  const removeAction = useCallback((id: string) => {
    setActions((prev) => prev.filter((a) => a.id !== id));
  }, []);

  const moveAction = useCallback((id: string, direction: 'up' | 'down') => {
    setActions((prev) => {
      const idx = prev.findIndex((a) => a.id === id);
      if (idx === -1) return prev;
      const target = direction === 'up' ? idx - 1 : idx + 1;
      if (target < 0 || target >= prev.length) return prev;
      const next = [...prev];
      [next[idx], next[target]] = [next[target], next[idx]];
      return next;
    });
  }, []);

  const resetActions = useCallback(() => setActions(DEFAULT_QUICK_ACTIONS), []);

  const value = useMemo(
    () => ({ actions, addAction, updateAction, removeAction, moveAction, resetActions }),
    [actions, addAction, updateAction, removeAction, moveAction, resetActions],
  );

  return (
    <QuickActionsContext.Provider value={value}>
      {children}
    </QuickActionsContext.Provider>
  );
};
