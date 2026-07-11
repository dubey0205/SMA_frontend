import React, { createContext, useContext, useState, useCallback, useMemo, useEffect } from 'react';
import type { ReactNode } from 'react';

/**
 * Single source of truth for fees + payments, shared by the accountant
 * (Fee Management) and parent (Payment Management) screens so their data
 * reconciles: an accountant "Mark as Paid" and a parent "Pay Now" both flow
 * through `payFee`, which flips the fee status AND appends a real receipt that
 * shows up in the accountant Payments tab. Persisted to localStorage for the demo.
 */

export type FeeStatus = 'pending' | 'paid' | 'overdue';

export interface FeeRecord {
  id: string;
  studentId: string;
  studentName: string;
  className: string;
  section: string;
  feeType: string;
  description: string;
  amount: number;
  dueDate: string;
  status: FeeStatus;
  parentId?: string; // owning parent (for the parent view); undefined = other family
  parentContact: string;
}

export interface PaymentRecord {
  id: string;
  receiptNo: string;
  feeId: string;
  studentId: string;
  studentName: string;
  amount: number;
  method: string;
  date: string;
}

// The demo parent (parent@school.com) is user id '3' in AuthContext; their two
// children own the fees tagged with parentId '3' below.
const DEMO_PARENT_ID = '3';

const initialFees: FeeRecord[] = [
  // ── Emma Johnson (child of the demo parent) ──
  { id: 'f1', studentId: 's1', studentName: 'Emma Johnson', className: 'Grade 10', section: 'A', feeType: 'Tuition', description: 'Tuition Fee – Semester 1', amount: 3000, dueDate: '2026-01-15', status: 'paid', parentId: DEMO_PARENT_ID, parentContact: '+91 98765 43210' },
  { id: 'f2', studentId: 's1', studentName: 'Emma Johnson', className: 'Grade 10', section: 'A', feeType: 'Transport', description: 'Transport Fee – January', amount: 1000, dueDate: '2026-07-10', status: 'pending', parentId: DEMO_PARENT_ID, parentContact: '+91 98765 43210' },
  { id: 'f3', studentId: 's1', studentName: 'Emma Johnson', className: 'Grade 10', section: 'A', feeType: 'Library', description: 'Library Fee – December', amount: 500, dueDate: '2026-06-20', status: 'overdue', parentId: DEMO_PARENT_ID, parentContact: '+91 98765 43210' },
  // ── Michael Johnson (child of the demo parent) ──
  { id: 'f4', studentId: 's2', studentName: 'Michael Johnson', className: 'Grade 8', section: 'B', feeType: 'Tuition', description: 'Tuition Fee – Semester 1', amount: 2500, dueDate: '2026-01-15', status: 'paid', parentId: DEMO_PARENT_ID, parentContact: '+91 98765 43210' },
  { id: 'f5', studentId: 's2', studentName: 'Michael Johnson', className: 'Grade 8', section: 'B', feeType: 'Laboratory', description: 'Laboratory Fee – January', amount: 1000, dueDate: '2026-07-20', status: 'pending', parentId: DEMO_PARENT_ID, parentContact: '+91 98765 43210' },
  // ── Other families (accountant-wide view only) ──
  { id: 'f6', studentId: 's3', studentName: 'Liam Smith', className: 'Grade 9', section: 'B', feeType: 'Transport', description: 'Transport Fee – June', amount: 400, dueDate: '2026-06-10', status: 'overdue', parentContact: '+91 91234 56780' },
  { id: 'f7', studentId: 's4', studentName: 'Olivia Brown', className: 'Grade 11', section: 'A', feeType: 'Lab', description: 'Lab Fee – Term 1', amount: 600, dueDate: '2026-07-12', status: 'pending', parentContact: '+91 87654 32109' },
  { id: 'f8', studentId: 's5', studentName: 'Noah Davis', className: 'Grade 8', section: 'C', feeType: 'Library', description: 'Library Fee – May', amount: 200, dueDate: '2026-06-01', status: 'paid', parentContact: '+91 76543 21098' },
  { id: 'f9', studentId: 's6', studentName: 'Ava Wilson', className: 'Grade 12', section: 'A', feeType: 'Tuition', description: 'Tuition Fee – Semester 1', amount: 2000, dueDate: '2026-07-15', status: 'pending', parentContact: '+91 99887 76655' },
  { id: 'f10', studentId: 's7', studentName: 'Sophia Miller', className: 'Grade 7', section: 'B', feeType: 'Misc', description: 'Miscellaneous', amount: 150, dueDate: '2026-06-08', status: 'overdue', parentContact: '+91 70123 45678' },
  { id: 'f11', studentId: 's8', studentName: 'Mason Garcia', className: 'Grade 10', section: 'B', feeType: 'Tuition', description: 'Tuition Fee – Semester 1', amount: 1500, dueDate: '2026-05-30', status: 'paid', parentContact: '+91 88990 11223' },
];

const initialPayments: PaymentRecord[] = [
  { id: 'p1', receiptNo: 'RCPT-1001', feeId: 'f1', studentId: 's1', studentName: 'Emma Johnson', amount: 3000, method: 'Card', date: '2026-01-10' },
  { id: 'p2', receiptNo: 'RCPT-1002', feeId: 'f4', studentId: 's2', studentName: 'Michael Johnson', amount: 2500, method: 'Bank Transfer', date: '2026-01-12' },
  { id: 'p3', receiptNo: 'RCPT-1003', feeId: 'f8', studentId: 's5', studentName: 'Noah Davis', amount: 200, method: 'Card', date: '2026-06-01' },
  { id: 'p4', receiptNo: 'RCPT-1004', feeId: 'f11', studentId: 's8', studentName: 'Mason Garcia', amount: 1500, method: 'Bank Transfer', date: '2026-05-30' },
];

interface PayFeeOptions {
  amount?: number; // defaults to the full fee amount
  method?: string; // human label, e.g. 'Card'
}

interface FeeContextValue {
  fees: FeeRecord[];
  payments: PaymentRecord[];
  /** Mark a fee paid and record a receipt. Returns the created payment (or null). */
  payFee: (feeId: string, options?: PayFeeOptions) => PaymentRecord | null;
  /** Fees belonging to a given parent (their children). */
  feesForParent: (parentId: string) => FeeRecord[];
}

const FEES_KEY = 'vidyahive_fees';
const PAYMENTS_KEY = 'vidyahive_payments';

const FeeContext = createContext<FeeContextValue | undefined>(undefined);

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (raw) return JSON.parse(raw) as T;
  } catch {
    /* ignore malformed storage */
  }
  return fallback;
}

export const FeeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [fees, setFees] = useState<FeeRecord[]>(() => load(FEES_KEY, initialFees));
  const [payments, setPayments] = useState<PaymentRecord[]>(() => load(PAYMENTS_KEY, initialPayments));

  useEffect(() => {
    try { localStorage.setItem(FEES_KEY, JSON.stringify(fees)); } catch { /* ignore */ }
  }, [fees]);
  useEffect(() => {
    try { localStorage.setItem(PAYMENTS_KEY, JSON.stringify(payments)); } catch { /* ignore */ }
  }, [payments]);

  const payFee = useCallback((feeId: string, options?: PayFeeOptions): PaymentRecord | null => {
    const fee = fees.find((f) => f.id === feeId);
    if (!fee || fee.status === 'paid') return null;

    const payment: PaymentRecord = {
      id: `pay-${Date.now()}`,
      receiptNo: `RCPT-${Math.floor(1100 + Math.random() * 8900)}`,
      feeId: fee.id,
      studentId: fee.studentId,
      studentName: fee.studentName,
      amount: options?.amount ?? fee.amount,
      method: options?.method ?? 'Cash',
      date: new Date().toISOString().slice(0, 10),
    };

    setFees((prev) => prev.map((f) => (f.id === feeId ? { ...f, status: 'paid' as FeeStatus } : f)));
    setPayments((prev) => [payment, ...prev]);
    return payment;
  }, [fees]);

  const feesForParent = useCallback(
    (parentId: string) => fees.filter((f) => f.parentId === parentId),
    [fees],
  );

  const value = useMemo<FeeContextValue>(
    () => ({ fees, payments, payFee, feesForParent }),
    [fees, payments, payFee, feesForParent],
  );

  return <FeeContext.Provider value={value}>{children}</FeeContext.Provider>;
};

export const useFees = (): FeeContextValue => {
  const ctx = useContext(FeeContext);
  if (!ctx) throw new Error('useFees must be used within a FeeProvider');
  return ctx;
};
