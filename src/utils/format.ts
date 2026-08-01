/** Shared formatting helpers (previously duplicated across ~6 components). */

/** Format an ISO/date string for display; returns the raw value if unparseable. */
export const formatDate = (value?: string): string => {
  if (!value) return '—';
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? value : parsed.toLocaleDateString();
};

/** Two-letter uppercase initials from a first/last name. */
export const makeInitials = (first?: string, last?: string): string =>
  `${(first?.[0] ?? '').toUpperCase()}${(last?.[0] ?? '').toUpperCase()}`;

/** Indian Rupee currency, with Indian digit grouping — e.g. formatINR(275000) → "₹2,75,000". */
export const formatINR = (amount: number): string =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);

/** Compact INR for headline figures — e.g. ₹22.5 L, ₹1.2 Cr, ₹85 K. */
export const formatINRCompact = (amount: number): string => {
  if (amount >= 1e7) return `₹${(amount / 1e7).toFixed(amount % 1e7 === 0 ? 0 : 1)} Cr`;
  if (amount >= 1e5) return `₹${(amount / 1e5).toFixed(amount % 1e5 === 0 ? 0 : 1)} L`;
  if (amount >= 1e3) return `₹${Math.round(amount / 1e3)} K`;
  return `₹${amount}`;
};

/**
 * UI terminology: schools say "Parent". "Guardian" is an internal domain term
 * only (FD-001) and must never surface in the interface — so any backend-supplied
 * display string is passed through this before rendering.
 */
export const toParentTerm = (text?: string): string =>
  (text ?? '').replace(/Guardians?/g, (m) => (m.endsWith('s') ? 'Parents' : 'Parent'))
    .replace(/guardians?/g, (m) => (m.endsWith('s') ? 'parents' : 'parent'));
