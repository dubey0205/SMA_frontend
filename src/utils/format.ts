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
