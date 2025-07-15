import { createTheme } from '@mui/material/styles';

// Refined blue palette
const paletteBlue = {
  deepBlue: '#1B263B', // primary main
  blueLight: '#415A77', // primary light
  blueAccent: '#3A86FF', // accent
  backgroundLight: '#F3F6FA', // slightly darker for contrast
  backgroundDark: '#18213A', // softened for comfort
  sidebarLight: '#E9EFF6', // new for sidebar
  sidebarDark: '#202B40', // new for dark sidebar
  surfaceLight: 'rgba(255,255,255,0.90)', // more glass
  surfaceDark: 'rgba(33,47,69,0.85)',
  cardShadowLight: '0 8px 32px rgba(27,38,59,0.12)',
  cardShadowDark: '0 8px 32px rgba(58,134,255,0.18)',
  sidebarBorderLight: '1.5px solid #D1E3F8',
  sidebarBorderDark: '1.5px solid #2C3A57',
  selectedSidebarLight: '#3A86FF22', // subtle blue pill
  selectedSidebarDark: '#3A86FF55', // more vibrant in dark
  textLight: '#1B263B',
  textDark: '#E0E6ED',
  success: '#43B0F1',
  warning: '#FFD166',
  error: '#EF476F',
};

export const theme = createTheme({
  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 900,
      lg: 1200,
      xl: 1536,
    },
  },
  palette: {
    mode: 'light',
    primary: {
      main: paletteBlue.deepBlue,
      light: paletteBlue.blueLight,
      dark: '#0D1B2A',
      contrastText: '#fff',
    },
    secondary: {
      main: paletteBlue.blueAccent,
      light: '#5C9EFA',
      dark: '#26547C',
      contrastText: '#fff',
    },
    background: {
      default: paletteBlue.backgroundLight,
      paper: paletteBlue.surfaceLight,
    },
    text: {
      primary: paletteBlue.textLight,
      secondary: paletteBlue.blueLight,
    },
    success: { main: paletteBlue.success },
    warning: { main: paletteBlue.warning },
    error: { main: paletteBlue.error },
    info: { main: paletteBlue.blueAccent },
    grey: {
      50: '#F5F8FA',
      100: '#E0E6ED',
      200: '#C7D0DD',
      300: '#A3B1C6',
      400: '#7B93B2',
      500: '#415A77',
      600: '#274060',
      700: '#1B263B',
      800: '#16213E',
      900: '#0D1B2A',
    },
  },
  typography: {
    fontFamily: '"Inter", "Poppins", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: { 
      fontWeight: 700, 
      color: paletteBlue.deepBlue,
      fontSize: '2.5rem',
      '@media (max-width:600px)': {
        fontSize: '2rem',
      },
      '@media (max-width:400px)': {
        fontSize: '1.75rem',
      },
    },
    h2: { 
      fontWeight: 600, 
      color: paletteBlue.deepBlue,
      fontSize: '2rem',
      '@media (max-width:600px)': {
        fontSize: '1.75rem',
      },
      '@media (max-width:400px)': {
        fontSize: '1.5rem',
      },
    },
    h3: { 
      fontWeight: 600, 
      color: paletteBlue.deepBlue,
      fontSize: '1.75rem',
      '@media (max-width:600px)': {
        fontSize: '1.5rem',
      },
      '@media (max-width:400px)': {
        fontSize: '1.25rem',
      },
    },
    h4: { 
      fontWeight: 600, 
      color: paletteBlue.deepBlue,
      fontSize: '1.5rem',
      '@media (max-width:600px)': {
        fontSize: '1.25rem',
      },
      '@media (max-width:400px)': {
        fontSize: '1.125rem',
      },
    },
    h5: { 
      fontWeight: 600, 
      color: paletteBlue.deepBlue,
      fontSize: '1.25rem',
      '@media (max-width:600px)': {
        fontSize: '1.125rem',
      },
    },
    h6: { 
      fontWeight: 600, 
      color: paletteBlue.deepBlue,
      fontSize: '1.125rem',
      '@media (max-width:600px)': {
        fontSize: '1rem',
      },
    },
    body1: { 
      color: paletteBlue.blueLight,
      fontSize: '1rem',
      '@media (max-width:600px)': {
        fontSize: '0.9375rem',
      },
    },
    body2: { 
      color: paletteBlue.blueLight,
      fontSize: '0.875rem',
      '@media (max-width:600px)': {
        fontSize: '0.8125rem',
      },
    },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  shape: { borderRadius: 16 },
  components: {
    MuiDrawer: {
      styleOverrides: {
        paper: {
          background: paletteBlue.sidebarLight,
          borderRight: paletteBlue.sidebarBorderLight,
          boxShadow: '0 2px 12px rgba(27,38,59,0.07)',
          width: 280,
          '@media (max-width:600px)': {
            width: '100%',
          },
        },
      },
    },
    MuiListItemButton: {
      styleOverrides: {
        root: {
          '&.Mui-selected, &.Mui-selected:hover': {
            background: '#fff', // pure white background
            color: paletteBlue.deepBlue, // main blue text/icons
            boxShadow: '0 2px 8px rgba(58,134,255,0.06)',
            borderRadius: 12,
            '& .MuiListItemIcon-root': {
              color: paletteBlue.deepBlue,
            },
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 20,
          background: paletteBlue.surfaceLight,
          backdropFilter: 'blur(22px)',
          border: '1px solid #E0E6ED',
          boxShadow: paletteBlue.cardShadowLight,
          '@media (max-width:600px)': {
            borderRadius: 16,
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          background: paletteBlue.surfaceLight,
          backdropFilter: 'blur(18px)',
          border: '1px solid #E0E6ED',
          '@media (max-width:600px)': {
            borderRadius: 12,
          },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          background: paletteBlue.deepBlue,
          color: '#fff',
          boxShadow: '0 4px 20px rgba(27,38,59,0.10)',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          fontWeight: 600,
          background: `linear-gradient(90deg, ${paletteBlue.deepBlue} 0%, ${paletteBlue.blueLight} 100%)`,
          color: '#fff',
          boxShadow: '0 2px 8px rgba(27,38,59,0.10)',
          '@media (max-width:600px)': {
            borderRadius: 10,
            fontSize: '0.875rem',
            padding: '8px 16px',
          },
        },
        contained: {
          background: `linear-gradient(90deg, ${paletteBlue.deepBlue} 0%, ${paletteBlue.blueAccent} 100%)`,
        },
        outlined: {
          borderColor: paletteBlue.blueAccent,
          color: paletteBlue.deepBlue,
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          background: 'rgba(255,255,255,0.8)',
          backdropFilter: 'blur(10px)',
          '@media (max-width:600px)': {
            borderRadius: 10,
          },
        },
      },
    },
    MuiTableContainer: {
      styleOverrides: {
        root: {
          '@media (max-width:600px)': {
            '& .MuiTable-root': {
              fontSize: '0.75rem',
            },
          },
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          '@media (max-width:600px)': {
            padding: '8px 4px',
          },
        },
      },
    },
  },
});

export const darkTheme = createTheme({
  breakpoints: {
    values: {
      xs: 0,
      sm: 600,
      md: 900,
      lg: 1200,
      xl: 1536,
    },
  },
  palette: {
    mode: 'dark',
    primary: {
      main: paletteBlue.blueAccent,
      light: '#5C9EFA',
      dark: paletteBlue.deepBlue,
      contrastText: '#fff',
    },
    secondary: {
      main: paletteBlue.deepBlue,
      light: paletteBlue.blueLight,
      dark: '#0D1B2A',
      contrastText: '#fff',
    },
    background: {
      default: paletteBlue.backgroundDark,
      paper: paletteBlue.surfaceDark,
    },
    text: {
      primary: paletteBlue.textDark,
      secondary: '#A3B1C6',
    },
    success: { main: paletteBlue.success },
    warning: { main: paletteBlue.warning },
    error: { main: paletteBlue.error },
    info: { main: paletteBlue.blueAccent },
    grey: {
      50: '#212F45',
      100: '#415A77',
      200: '#274060',
      300: '#1B263B',
      400: '#16213E',
      500: '#0D1B2A',
      600: '#0D1B2A',
      700: '#16213E',
      800: '#1B263B',
      900: '#212F45',
    },
  },
  typography: {
    fontFamily: '"Inter", "Poppins", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: { 
      fontWeight: 700, 
      color: paletteBlue.textDark,
      fontSize: '2.5rem',
      '@media (max-width:600px)': {
        fontSize: '2rem',
      },
      '@media (max-width:400px)': {
        fontSize: '1.75rem',
      },
    },
    h2: { 
      fontWeight: 600, 
      color: paletteBlue.textDark,
      fontSize: '2rem',
      '@media (max-width:600px)': {
        fontSize: '1.75rem',
      },
      '@media (max-width:400px)': {
        fontSize: '1.5rem',
      },
    },
    h3: { 
      fontWeight: 600, 
      color: paletteBlue.textDark,
      fontSize: '1.75rem',
      '@media (max-width:600px)': {
        fontSize: '1.5rem',
      },
      '@media (max-width:400px)': {
        fontSize: '1.25rem',
      },
    },
    h4: { 
      fontWeight: 600, 
      color: paletteBlue.textDark,
      fontSize: '1.5rem',
      '@media (max-width:600px)': {
        fontSize: '1.25rem',
      },
      '@media (max-width:400px)': {
        fontSize: '1.125rem',
      },
    },
    h5: { 
      fontWeight: 600, 
      color: paletteBlue.textDark,
      fontSize: '1.25rem',
      '@media (max-width:600px)': {
        fontSize: '1.125rem',
      },
    },
    h6: { 
      fontWeight: 600, 
      color: paletteBlue.textDark,
      fontSize: '1.125rem',
      '@media (max-width:600px)': {
        fontSize: '1rem',
      },
    },
    body1: { 
      color: '#A3B1C6',
      fontSize: '1rem',
      '@media (max-width:600px)': {
        fontSize: '0.9375rem',
      },
    },
    body2: { 
      color: '#A3B1C6',
      fontSize: '0.875rem',
      '@media (max-width:600px)': {
        fontSize: '0.8125rem',
      },
    },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  shape: { borderRadius: 16 },
  components: {
    MuiDrawer: {
      styleOverrides: {
        paper: {
          background: paletteBlue.sidebarDark,
          borderRight: paletteBlue.sidebarBorderDark,
          boxShadow: '0 2px 16px rgba(58,134,255,0.10)',
          width: 280,
          '@media (max-width:600px)': {
            width: '100%',
          },
        },
      },
    },
    MuiListItemButton: {
      styleOverrides: {
        root: {
          '&.Mui-selected, &.Mui-selected:hover': {
            background: paletteBlue.selectedSidebarDark,
            boxShadow: '0 2px 12px rgba(58,134,255,0.18)',
            borderRadius: 12,
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 20,
          background: 'rgba(33,47,69,0.70)', // lighter for more glass
          backdropFilter: 'blur(26px)',
          border: '1px solid #415A77',
          boxShadow: paletteBlue.cardShadowDark,
          '@media (max-width:600px)': {
            borderRadius: 16,
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          background: paletteBlue.surfaceDark,
          backdropFilter: 'blur(18px)',
          border: '1px solid #415A77',
          '@media (max-width:600px)': {
            borderRadius: 12,
          },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          background: paletteBlue.backgroundDark,
          color: paletteBlue.textDark,
          boxShadow: '0 4px 20px rgba(58,134,255,0.15)',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          fontWeight: 600,
          background: `linear-gradient(90deg, ${paletteBlue.blueAccent} 0%, ${paletteBlue.deepBlue} 100%)`,
          color: '#fff',
          boxShadow: '0 2px 8px rgba(58,134,255,0.15)',
          '@media (max-width:600px)': {
            borderRadius: 10,
            fontSize: '0.875rem',
            padding: '8px 16px',
          },
        },
        contained: {
          background: `linear-gradient(90deg, ${paletteBlue.blueAccent} 0%, ${paletteBlue.deepBlue} 100%)`,
        },
        outlined: {
          borderColor: paletteBlue.blueAccent,
          color: paletteBlue.textDark,
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          background: 'rgba(33,47,69,0.8)',
          backdropFilter: 'blur(10px)',
          '@media (max-width:600px)': {
            borderRadius: 10,
          },
        },
      },
    },
    MuiTableContainer: {
      styleOverrides: {
        root: {
          '@media (max-width:600px)': {
            '& .MuiTable-root': {
              fontSize: '0.75rem',
            },
          },
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          '@media (max-width:600px)': {
            padding: '8px 4px',
          },
        },
      },
    },
  },
});

export { theme as default }; 