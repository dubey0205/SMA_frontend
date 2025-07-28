import React, { useState, useEffect } from 'react';
import { Box, CssBaseline, useTheme, useMediaQuery } from '@mui/material';
import { ThemeProvider } from '@mui/material/styles';
import { Toaster } from 'react-hot-toast';
import Sidebar from './Sidebar';
import Header from './Header';
import { theme, darkTheme } from '../../theme/theme';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const stored = localStorage.getItem('isDarkMode');
    return stored ? JSON.parse(stored) : false;
  });
  const themeInstance = isDarkMode ? darkTheme : theme;
  const themeHook = useTheme();
  const isMobile = useMediaQuery(themeHook.breakpoints.down('md'));
  const isSmallMobile = useMediaQuery(themeHook.breakpoints.down('sm'));

  // Auto-close sidebar on mobile
  useEffect(() => {
    if (isMobile) {
      setSidebarOpen(false);
    } else {
      setSidebarOpen(true);
    }
  }, [isMobile]);

  const handleSidebarToggle = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleThemeToggle = () => {
    setIsDarkMode((prev: boolean) => {
      localStorage.setItem('isDarkMode', JSON.stringify(!prev));
      return !prev;
    });
  };

  return (
    <ThemeProvider theme={themeInstance}>
      <CssBaseline />
      <Box sx={{ display: 'flex', minHeight: '100vh' }}>
        <Sidebar 
          open={sidebarOpen} 
          onToggle={handleSidebarToggle}
          variant={isMobile ? 'temporary' : 'persistent'}
        />
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            display: 'flex',
            flexDirection: 'column',
            minHeight: '100vh',
            width: '100%',
          }}
        >
          <Header
            onSidebarToggle={handleSidebarToggle}
            onThemeToggle={handleThemeToggle}
            isDarkMode={isDarkMode}
          />
          <Box
            sx={{
              flexGrow: 1,
              mt: { xs: 7, sm: 8, md: 8 },
              ml: { 
                xs: 0, 
                md: sidebarOpen ? '240px' : 0 
              },
              p: { 
                xs: 1, 
                sm: 2, 
                md: 2 
              },
              width: { 
                xs: '100%', 
                md: sidebarOpen ? 'calc(100% - 240px)' : '100%' 
              },
              maxWidth: '100%',
              overflow: 'hidden',
              transition: themeInstance.transitions.create(['margin', 'width'], {
                easing: themeInstance.transitions.easing.sharp,
                duration: themeInstance.transitions.duration.leavingScreen,
              }),
              '@media (max-width:600px)': {
                p: 1,
              },
            }}
          >
            {children}
          </Box>
        </Box>
      </Box>
      <Toaster
        position={isSmallMobile ? "top-center" : "top-right"}
        toastOptions={{
          duration: 4000,
          style: {
            background: themeInstance.palette.background.paper,
            color: themeInstance.palette.text.primary,
            border: `1px solid ${themeInstance.palette.divider}`,
            borderRadius: '12px',
            fontSize: isSmallMobile ? '0.875rem' : '1rem',
            maxWidth: isSmallMobile ? '90vw' : '400px',
          },
        }}
      />
    </ThemeProvider>
  );
};

export default Layout; 