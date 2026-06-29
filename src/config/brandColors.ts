/**
 * Single source of truth for brand + semantic colors.
 * Previously these hex values were duplicated across ~19 component files.
 */
export const BRAND = {
  navy: '#0A2E52',
  blue: '#0B5FB0',
  blueDark: '#08487F',
  gold: '#CA8A04',
  goldBright: '#F0C24B',
  green: '#16A34A',
  red: '#DC2626',
  amber: '#F59E0B',
  slate: '#475569',
  grey: '#6B7280',
} as const;

/** Ordered palette for charts (pies/bars with multiple series). */
export const CHART_PALETTE = [
  BRAND.blue,
  BRAND.navy,
  BRAND.gold,
  BRAND.green,
  '#3B82F6',
  BRAND.grey,
] as const;
