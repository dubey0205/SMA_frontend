import { createTheme } from '@mui/material/styles';

// VidyaHive blue and grey palette
const paletteBlue = {
  deepBlue: '#004170', // primary main - deep blue
  blueLight: '#0056B3', // primary light - medium blue
  blueAccent: '#0077CC', // accent - light blue
  blueDark: '#002E4D', // darker blue for hover states
  backgroundLight: '#FFFFFF', // pure white background
  backgroundDark: '#0F172A', // dark background for footer
  sidebarLight: '#F8FAFC', // light grey sidebar
  sidebarDark: '#374151', // dark grey sidebar
  surfaceLight: 'rgba(255,255,255,0.95)', // glass effect
  surfaceDark: 'rgba(31,41,55,0.85)',
  cardShadowLight: '0 8px 32px rgba(30,64,175,0.12)',
  cardShadowDark: '0 8px 32px rgba(30,64,175,0.18)',
  sidebarBorderLight: '1.5px solid #E5E7EB',
  sidebarBorderDark: '1.5px solid #4B5563',
  selectedSidebarLight: '#1E40AF22', // subtle blue pill
  selectedSidebarDark: '#1E40AF55', // more vibrant in dark
  textLight: '#1F2937',
  textDark: '#F9FAFB',
  textSecondary: '#6B7280', // grey text
  success: '#10B981',
  warning: '#F59E0B',
  error: '#EF4444',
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
      secondary: paletteBlue.textSecondary,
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
      color: paletteBlue.textSecondary,
      fontSize: '1rem',
      '@media (max-width:600px)': {
        fontSize: '0.9375rem',
      },
    },
    body2: { 
      color: paletteBlue.textSecondary,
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
            padding: '16px',
          },
          '@media (max-width:400px)': {
            borderRadius: 12,
            padding: '12px',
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
          background: `linear-gradient(135deg, ${paletteBlue.deepBlue} 0%, ${paletteBlue.blueLight} 100%)`,
          color: '#fff',
          boxShadow: '0 2px 8px rgba(30,64,175,0.15)',
          transition: 'all 0.3s ease-in-out',
          '&:hover': {
            background: `linear-gradient(135deg, ${paletteBlue.blueDark} 0%, ${paletteBlue.deepBlue} 100%)`,
            transform: 'translateY(-1px)',
            boxShadow: '0 4px 12px rgba(30,64,175,0.25)',
          },
          '@media (max-width:600px)': {
            borderRadius: 10,
            fontSize: '0.875rem',
            padding: '8px 16px',
          },
          '@media (max-width:400px)': {
            fontSize: '0.8125rem',
            padding: '6px 12px',
          },
        },
        contained: {
          background: `linear-gradient(135deg, ${paletteBlue.deepBlue} 0%, ${paletteBlue.blueLight} 100%)`,
          '&:hover': {
            background: `linear-gradient(135deg, ${paletteBlue.blueDark} 0%, ${paletteBlue.deepBlue} 100%)`,
          },
        },
        outlined: {
          borderColor: paletteBlue.blueLight,
          color: paletteBlue.deepBlue,
          background: 'transparent',
          '&:hover': {
            background: `linear-gradient(135deg, ${paletteBlue.deepBlue} 0%, ${paletteBlue.blueLight} 100%)`,
            color: '#fff',
            borderColor: 'transparent',
          },
        },
        sizeLarge: {
          '@media (max-width:600px)': {
            padding: '12px 24px',
            fontSize: '1rem',
          },
          '@media (max-width:400px)': {
            padding: '10px 20px',
            fontSize: '0.9375rem',
          },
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
    MuiContainer: {
      styleOverrides: {
        root: {
          '@media (max-width:600px)': {
            paddingLeft: '16px',
            paddingRight: '16px',
          },
          '@media (max-width:400px)': {
            paddingLeft: '12px',
            paddingRight: '12px',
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
          background: `linear-gradient(135deg, ${paletteBlue.deepBlue} 0%, ${paletteBlue.blueLight} 100%)`,
          color: '#fff',
          boxShadow: '0 2px 8px rgba(30,64,175,0.15)',
          transition: 'all 0.3s ease-in-out',
          '&:hover': {
            background: `linear-gradient(135deg, ${paletteBlue.blueDark} 0%, ${paletteBlue.deepBlue} 100%)`,
            transform: 'translateY(-1px)',
            boxShadow: '0 4px 12px rgba(30,64,175,0.25)',
          },
          '@media (max-width:600px)': {
            borderRadius: 10,
            fontSize: '0.875rem',
            padding: '8px 16px',
          },
        },
        contained: {
          background: `linear-gradient(135deg, ${paletteBlue.deepBlue} 0%, ${paletteBlue.blueLight} 100%)`,
          '&:hover': {
            background: `linear-gradient(135deg, ${paletteBlue.blueDark} 0%, ${paletteBlue.deepBlue} 100%)`,
          },
        },
        outlined: {
          borderColor: paletteBlue.blueLight,
          color: paletteBlue.textDark,
          background: 'transparent',
          '&:hover': {
            background: `linear-gradient(135deg, ${paletteBlue.deepBlue} 0%, ${paletteBlue.blueLight} 100%)`,
            color: '#fff',
            borderColor: 'transparent',
          },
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