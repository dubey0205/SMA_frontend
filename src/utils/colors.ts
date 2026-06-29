/** MUI Chip/Button semantic color union — replaces scattered `as any` casts. */
export type ChipColor = 'default' | 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning';

/** Attendance % → semantic color. */
export const attendanceColor = (pct: number): ChipColor =>
  pct >= 90 ? 'success' : pct >= 80 ? 'warning' : 'error';

/** Letter grade (A/B/C…) → semantic color. */
export const gradeColor = (grade: string): ChipColor => {
  const g = grade.charAt(0).toUpperCase();
  if (g === 'A') return 'success';
  if (g === 'B') return 'info';
  if (g === 'C') return 'warning';
  return 'error';
};

/** Generic status string → semantic color. */
export const statusColor = (status: string): ChipColor => {
  switch (status.toLowerCase()) {
    case 'active':
    case 'paid':
    case 'present':
    case 'approved':
    case 'completed':
    case 'submitted':
      return 'success';
    case 'pending':
    case 'in-progress':
    case 'late':
    case 'partial':
      return 'warning';
    case 'overdue':
    case 'absent':
    case 'rejected':
    case 'failed':
    case 'inactive':
      return 'error';
    default:
      return 'default';
  }
};
