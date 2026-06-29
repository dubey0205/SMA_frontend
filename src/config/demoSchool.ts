/**
 * Single source of truth for the demo school's headline figures.
 *
 * The marketing landing page and the in-app admin dashboard used to show
 * unrelated, contradictory numbers (e.g. 1,234 vs 8 students, $275K vs other
 * fee totals). Both now read from here so the figures reconcile during a demo.
 */
export const SCHOOL_STATS = {
  students: 1248,
  teachers: 86,
  attendanceRate: 94, // %
  /** Fees collected this academic year, in ₹ (≈ admin "Fee Collection", all classes / annual). */
  feesCollected: 2250000,
};
