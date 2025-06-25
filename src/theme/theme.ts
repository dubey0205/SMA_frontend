import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    primary: {
      main: '#0D47A1', // Deep blue
      light: '#1976D2', // Medium blue
      dark: '#0A3D8F', // Darker blue
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#42A5F5', // Light blue
      light: '#64B5F6',
      dark: '#1E88E5',
      contrastText: '#ffffff',
    },
    background: {
      default: '#E3F2FD', // Very light blue background
      paper: 'rgba(255, 255, 255, 0.8)', // Translucent white
    },
    text: {
      primary: '#1A237E',
      secondary: '#3949AB',
    },
    grey: {
      50: '#F5F9FF',
      100: '#E8F0FE',
      200: '#D1E7FD',
      300: '#B3D9FC',
      400: '#8CC5FA',
      500: '#5BA3F7',
      600: '#3B82F6',
      700: '#2563EB',
      800: '#1D4ED8',
      900: '#1E40AF',
    },
    success: {
      main: '#10B981',
      light: '#34D399',
      dark: '#059669',
    },
    warning: {
      main: '#F59E0B',
      light: '#FBBF24',
      dark: '#D97706',
    },
    error: {
      main: '#EF4444',
      light: '#F87171',
      dark: '#DC2626',
    },
    info: {
      main: '#3B82F6',
      light: '#60A5FA',
      dark: '#2563EB',
    },
  },
  typography: {
    fontFamily: '"Inter", "Poppins", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: {
      fontSize: '2.5rem',
      fontWeight: 700,
      lineHeight: 1.2,
      color: '#1A237E',
    },
    h2: {
      fontSize: '2rem',
      fontWeight: 600,
      lineHeight: 1.3,
      color: '#1A237E',
    },
    h3: {
      fontSize: '1.75rem',
      fontWeight: 600,
      lineHeight: 1.4,
      color: '#1A237E',
    },
    h4: {
      fontSize: '1.5rem',
      fontWeight: 600,
      lineHeight: 1.4,
      color: '#1A237E',
    },
    h5: {
      fontSize: '1.25rem',
      fontWeight: 600,
      lineHeight: 1.5,
      color: '#1A237E',
    },
    h6: {
      fontSize: '1.125rem',
      fontWeight: 600,
      lineHeight: 1.5,
      color: '#1A237E',
    },
    body1: {
      fontSize: '1rem',
      lineHeight: 1.6,
      color: '#3949AB',
    },
    body2: {
      fontSize: '0.875rem',
      lineHeight: 1.6,
      color: '#3949AB',
    },
    button: {
      textTransform: 'none',
      fontWeight: 600,
    },
  },
  shape: {
    borderRadius: 16,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          padding: '12px 24px',
          fontWeight: 600,
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          '&:hover': {
            backdropFilter: 'blur(15px)',
            transform: 'translateY(-2px)',
            boxShadow: '0 8px 25px rgba(13, 71, 161, 0.3)',
          },
        },
        contained: {
          background: 'linear-gradient(135deg, #0D47A1 0%, #1976D2 100%)',
          boxShadow: '0 4px 15px rgba(13, 71, 161, 0.3)',
          '&:hover': {
            background: 'linear-gradient(135deg, #0A3D8F 0%, #1565C0 100%)',
            boxShadow: '0 8px 25px rgba(13, 71, 161, 0.4)',
          },
        },
        outlined: {
          borderWidth: 2,
          backdropFilter: 'blur(10px)',
          background: 'rgba(255, 255, 255, 0.1)',
          '&:hover': {
            borderWidth: 2,
            background: 'rgba(255, 255, 255, 0.2)',
            backdropFilter: 'blur(15px)',
          },
        },
        text: {
          '&:hover': {
            background: 'rgba(13, 71, 161, 0.1)',
            backdropFilter: 'blur(10px)',
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 20,
          background: 'rgba(255, 255, 255, 0.8)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.3)',
          boxShadow: '0 8px 32px rgba(13, 71, 161, 0.1)',
          transition: 'all 0.3s ease-in-out',
          '&:hover': {
            transform: 'translateY(-4px)',
            boxShadow: '0 12px 40px rgba(13, 71, 161, 0.15)',
            backdropFilter: 'blur(25px)',
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          background: 'rgba(255, 255, 255, 0.8)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.3)',
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 12,
            background: 'rgba(255, 255, 255, 0.6)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.3)',
            '&:hover': {
              background: 'rgba(255, 255, 255, 0.8)',
              backdropFilter: 'blur(15px)',
            },
            '&.Mui-focused': {
              background: 'rgba(255, 255, 255, 0.9)',
              backdropFilter: 'blur(20px)',
              borderColor: '#0D47A1',
              boxShadow: '0 0 0 3px rgba(13, 71, 161, 0.1)',
            },
          },
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          background: 'rgba(255, 255, 255, 0.9)',
          backdropFilter: 'blur(20px)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.3)',
          boxShadow: '0 4px 20px rgba(13, 71, 161, 0.1)',
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          background: 'rgba(255, 255, 255, 0.9)',
          backdropFilter: 'blur(20px)',
          borderRight: '1px solid rgba(255, 255, 255, 0.3)',
          boxShadow: '4px 0 20px rgba(13, 71, 161, 0.1)',
        },
      },
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(25px)',
          border: '1px solid rgba(255, 255, 255, 0.4)',
          borderRadius: 20,
          boxShadow: '0 20px 60px rgba(13, 71, 161, 0.2)',
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          backdropFilter: 'blur(10px)',
          background: 'rgba(255, 255, 255, 0.6)',
          border: '1px solid rgba(255, 255, 255, 0.3)',
          '&:hover': {
            background: 'rgba(255, 255, 255, 0.8)',
            backdropFilter: 'blur(15px)',
          },
        },
      },
    },
    MuiMenu: {
      styleOverrides: {
        paper: {
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(255, 255, 255, 0.3)',
          borderRadius: 16,
          boxShadow: '0 10px 40px rgba(13, 71, 161, 0.15)',
        },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          background: 'rgba(26, 35, 126, 0.9)',
          backdropFilter: 'blur(10px)',
          borderRadius: 8,
          fontSize: '0.875rem',
        },
      },
    },
  },
});

export const darkTheme = createTheme({
  ...theme,
  palette: {
    mode: 'dark',
    primary: {
      main: '#42A5F5',
      light: '#64B5F6',
      dark: '#1976D2',
      contrastText: '#ffffff',
    },
    secondary: {
      main: '#90CAF9',
      light: '#BBDEFB',
      dark: '#42A5F5',
      contrastText: '#ffffff',
    },
    background: {
      default: '#0A1929',
      paper: 'rgba(26, 35, 126, 0.8)',
    },
    text: {
      primary: '#E3F2FD',
      secondary: '#BBDEFB',
    },
  },
  components: {
    ...theme.components,
    MuiCard: {
      styleOverrides: {
        root: {
          background: 'rgba(26, 35, 126, 0.8)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(66, 165, 245, 0.3)',
          '&:hover': {
            background: 'rgba(26, 35, 126, 0.9)',
            backdropFilter: 'blur(25px)',
          },
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            background: 'rgba(26, 35, 126, 0.6)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(66, 165, 245, 0.3)',
            '&:hover': {
              background: 'rgba(26, 35, 126, 0.8)',
            },
            '&.Mui-focused': {
              background: 'rgba(26, 35, 126, 0.9)',
              borderColor: '#42A5F5',
            },
          },
        },
      },
    },
  },
}); 