import React, { useState } from 'react';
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
        <Sidebar open={sidebarOpen && !isMobile} onToggle={handleSidebarToggle} />
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            display: 'flex',
            flexDirection: 'column',
            minHeight: '100vh',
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
              mt: { xs: 7, md: 8 },
              ml: { xs: 0, md: sidebarOpen ? '280px' : 0 },
              transition: themeInstance.transitions.create(['margin'], {
                easing: themeInstance.transitions.easing.sharp,
                duration: themeInstance.transitions.duration.leavingScreen,
              }),
            }}
          >
            {children}
          </Box>
        </Box>
      </Box>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: themeInstance.palette.background.paper,
            color: themeInstance.palette.text.primary,
            border: `1px solid ${themeInstance.palette.divider}`,
          },
        }}
      />
    </ThemeProvider>
  );
};

export default Layout; 