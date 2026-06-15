import { createTheme, alpha } from '@mui/material/styles';

/**
 * VidyaHive design system — clean, minimal SaaS aesthetic.
 *
 * Principles:
 *  - Flat white surfaces on a soft neutral canvas (no glassmorphism / blur).
 *  - Brand blue is used as an accent for actions and highlights, not as a fill
 *    on every element. Headings are slate, not blue.
 *  - Crisp 1px borders + restrained shadows instead of heavy coloured shadows.
 *  - Consistent spacing and small, modern radii.
 */

// Layout constants shared across the shell.
export const SIDEBAR_WIDTH = 264;
export const HEADER_HEIGHT = 64;

const brand = {
  // Brand blue scale (anchored on the existing VidyaHive deep blue).
  primary: '#0B5FB0',
  primaryDark: '#08487F',
  primaryLight: '#3B82F6',
  accent: '#0077CC',
};

const neutral = {
  canvas: '#F7F9FC', // app background
  surface: '#FFFFFF', // cards / paper
  border: '#E6EAF0', // hairline borders + dividers
  borderStrong: '#D5DBE5',
  text: '#0F172A', // slate-900
  textSecondary: '#5B6677', // slate-500/600
  textMuted: '#94A3B8', // slate-400
};

const status = {
  success: '#16A34A',
  warning: '#D97706',
  error: '#DC2626',
  info: brand.accent,
};

const cardShadow = '0 1px 2px rgba(16,24,40,0.04), 0 1px 3px rgba(16,24,40,0.06)';
const overlayShadow = '0 8px 28px rgba(16,24,40,0.12), 0 2px 6px rgba(16,24,40,0.06)';

export const theme = createTheme({
  breakpoints: {
    values: { xs: 0, sm: 600, md: 900, lg: 1200, xl: 1536 },
  },
  palette: {
    mode: 'light',
    primary: {
      main: brand.primary,
      light: brand.primaryLight,
      dark: brand.primaryDark,
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: brand.accent,
      light: '#3B9BE0',
      dark: '#005A9C',
      contrastText: '#FFFFFF',
    },
    background: {
      default: neutral.canvas,
      paper: neutral.surface,
    },
    text: {
      primary: neutral.text,
      secondary: neutral.textSecondary,
    },
    divider: neutral.border,
    success: { main: status.success, contrastText: '#FFFFFF' },
    warning: { main: status.warning, contrastText: '#FFFFFF' },
    error: { main: status.error, contrastText: '#FFFFFF' },
    info: { main: status.info, contrastText: '#FFFFFF' },
    grey: {
      50: '#F8FAFC',
      100: '#F1F5F9',
      200: '#E2E8F0',
      300: '#CBD5E1',
      400: '#94A3B8',
      500: '#64748B',
      600: '#475569',
      700: '#334155',
      800: '#1E293B',
      900: '#0F172A',
    },
  },
  typography: {
    fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: { fontWeight: 700, fontSize: '2.25rem', lineHeight: 1.2, letterSpacing: '-0.02em', color: neutral.text },
    h2: { fontWeight: 700, fontSize: '1.875rem', lineHeight: 1.25, letterSpacing: '-0.02em', color: neutral.text },
    h3: { fontWeight: 700, fontSize: '1.5rem', lineHeight: 1.3, letterSpacing: '-0.01em', color: neutral.text },
    h4: { fontWeight: 700, fontSize: '1.25rem', lineHeight: 1.35, letterSpacing: '-0.01em', color: neutral.text },
    h5: { fontWeight: 600, fontSize: '1.125rem', lineHeight: 1.4, color: neutral.text },
    h6: { fontWeight: 600, fontSize: '1rem', lineHeight: 1.45, color: neutral.text },
    subtitle1: { fontWeight: 600, fontSize: '0.95rem', lineHeight: 1.5, color: neutral.text },
    subtitle2: { fontWeight: 600, fontSize: '0.8125rem', lineHeight: 1.5, color: neutral.text },
    body1: { fontWeight: 400, fontSize: '0.9375rem', lineHeight: 1.6, color: neutral.textSecondary },
    body2: { fontWeight: 400, fontSize: '0.875rem', lineHeight: 1.6, color: neutral.textSecondary },
    caption: { fontSize: '0.75rem', lineHeight: 1.5, color: neutral.textMuted },
    button: { textTransform: 'none', fontWeight: 600, fontSize: '0.875rem', letterSpacing: 0 },
  },
  shape: { borderRadius: 10 },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: neutral.canvas,
          color: neutral.text,
        },
        '*::-webkit-scrollbar': { width: 10, height: 10 },
        '*::-webkit-scrollbar-track': { background: 'transparent' },
        '*::-webkit-scrollbar-thumb': {
          background: neutral.borderStrong,
          borderRadius: 8,
          border: '2px solid transparent',
          backgroundClip: 'content-box',
        },
        '*::-webkit-scrollbar-thumb:hover': { background: neutral.textMuted, backgroundClip: 'content-box' },
      },
    },
    MuiAppBar: {
      defaultProps: { elevation: 0, color: 'inherit' },
      styleOverrides: {
        root: {
          backgroundColor: neutral.surface,
          color: neutral.text,
          borderBottom: `1px solid ${neutral.border}`,
          boxShadow: 'none',
          backgroundImage: 'none',
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundColor: neutral.surface,
          borderRight: `1px solid ${neutral.border}`,
          boxShadow: 'none',
          backgroundImage: 'none',
          width: SIDEBAR_WIDTH,
        },
      },
    },
    MuiCard: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: {
          borderRadius: 14,
          backgroundColor: neutral.surface,
          backgroundImage: 'none',
          border: `1px solid ${neutral.border}`,
          boxShadow: cardShadow,
        },
      },
    },
    MuiCardContent: {
      styleOverrides: {
        root: {
          padding: 24,
          '&:last-child': { paddingBottom: 24 },
          '@media (max-width:600px)': {
            padding: 16,
            '&:last-child': { paddingBottom: 16 },
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: { backgroundImage: 'none' },
        rounded: { borderRadius: 12 },
        outlined: { borderColor: neutral.border },
      },
    },
    MuiMenu: {
      styleOverrides: {
        paper: {
          borderRadius: 12,
          border: `1px solid ${neutral.border}`,
          boxShadow: overlayShadow,
          marginTop: 6,
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: 16,
          border: `1px solid ${neutral.border}`,
          boxShadow: overlayShadow,
        },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          borderRadius: 8,
          fontWeight: 600,
          paddingInline: 16,
          paddingBlock: 8,
          boxShadow: 'none',
          transition: 'background-color .18s ease, border-color .18s ease, color .18s ease',
        },
        contained: {
          boxShadow: 'none',
          '&:hover': { boxShadow: 'none' },
        },
        containedPrimary: {
          backgroundColor: brand.primary,
          '&:hover': { backgroundColor: brand.primaryDark },
        },
        outlined: {
          borderColor: neutral.borderStrong,
          color: neutral.text,
          backgroundColor: neutral.surface,
          '&:hover': {
            borderColor: brand.primary,
            backgroundColor: alpha(brand.primary, 0.04),
            color: brand.primary,
          },
        },
        text: {
          color: brand.primary,
          '&:hover': { backgroundColor: alpha(brand.primary, 0.06) },
        },
        sizeSmall: { paddingInline: 12, paddingBlock: 5, fontSize: '0.8125rem' },
        sizeLarge: { paddingInline: 22, paddingBlock: 11, fontSize: '0.9375rem' },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          color: neutral.textSecondary,
          '&:hover': { backgroundColor: alpha(brand.primary, 0.06), color: brand.primary },
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          backgroundColor: neutral.surface,
          '& fieldset': { borderColor: neutral.borderStrong },
          '&:hover fieldset': { borderColor: neutral.textMuted },
          '&.Mui-focused fieldset': { borderWidth: 1, borderColor: brand.primary },
        },
        input: { '&::placeholder': { color: neutral.textMuted, opacity: 1 } },
      },
    },
    MuiInputLabel: {
      styleOverrides: { root: { color: neutral.textSecondary } },
    },
    MuiListItemButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          '&.Mui-selected, &.Mui-selected:hover': {
            backgroundColor: alpha(brand.primary, 0.1),
            color: brand.primary,
            '& .MuiListItemIcon-root': { color: brand.primary },
          },
          '&:hover': { backgroundColor: alpha(neutral.text, 0.04) },
        },
      },
    },
    MuiListItemIcon: {
      styleOverrides: { root: { minWidth: 38, color: neutral.textSecondary } },
    },
    MuiChip: {
      styleOverrides: {
        root: { borderRadius: 8, fontWeight: 600 },
        sizeSmall: { height: 22 },
        outlined: { borderColor: neutral.border },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: { backgroundColor: neutral.text, borderRadius: 8, fontSize: '0.75rem', padding: '6px 10px' },
      },
    },
    MuiTableHead: {
      styleOverrides: {
        root: { '& .MuiTableCell-root': { backgroundColor: neutral.canvas } },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: { borderBottom: `1px solid ${neutral.border}` },
        head: {
          fontWeight: 600,
          fontSize: '0.75rem',
          textTransform: 'uppercase',
          letterSpacing: '0.04em',
          color: neutral.textSecondary,
        },
      },
    },
    MuiDivider: {
      styleOverrides: { root: { borderColor: neutral.border } },
    },
    MuiAvatar: {
      styleOverrides: { root: { fontWeight: 600, fontSize: '0.875rem' } },
    },
    MuiContainer: {
      styleOverrides: {
        root: {
          '@media (max-width:600px)': { paddingLeft: 16, paddingRight: 16 },
        },
      },
    },
  },
});

export { theme as default };
