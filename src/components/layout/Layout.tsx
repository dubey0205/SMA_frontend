import React, { useState, useEffect } from 'react';
import { Box, CssBaseline, useTheme, useMediaQuery } from '@mui/material';
import { ThemeProvider } from '@mui/material/styles';
import { Toaster } from 'react-hot-toast';
import Sidebar from './Sidebar';
import Header from './Header';
import ScrollToTopButton from '../common/ScrollToTopButton';
import { theme, SIDEBAR_WIDTH, HEADER_HEIGHT } from '../../theme/theme';

interface LayoutProps {
  children: React.ReactNode;
}

const LayoutContent: React.FC<LayoutProps> = ({ children }) => {
  const muiTheme = useTheme();
  const isMobile = useMediaQuery(muiTheme.breakpoints.down('md'));
  const isSmallMobile = useMediaQuery(muiTheme.breakpoints.down('sm'));
  const [sidebarOpen, setSidebarOpen] = useState(!isMobile);

  // Keep the sidebar collapsed on mobile and expanded on larger screens.
  useEffect(() => {
    setSidebarOpen(!isMobile);
  }, [isMobile]);

  const handleSidebarToggle = () => setSidebarOpen((prev) => !prev);

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
      <CssBaseline />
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
          minWidth: 0,
          // The persistent Drawer already reserves SIDEBAR_WIDTH in the flex row.
          // So main needs NO left margin when open; when closed (drawer slid out)
          // a negative margin reclaims that reserved space. (Adding a positive
          // margin here as well caused a full sidebar-width empty gap.)
          ml: { xs: 0, md: sidebarOpen ? 0 : `-${SIDEBAR_WIDTH}px` },
          transition: muiTheme.transitions.create('margin', {
            easing: muiTheme.transitions.easing.sharp,
            duration: muiTheme.transitions.duration.leavingScreen,
          }),
        }}
      >
        <Header onSidebarToggle={handleSidebarToggle} />
        <Box
          sx={{
            flexGrow: 1,
            mt: `${HEADER_HEIGHT}px`,
            // Pages own their own padding; Layout only reserves the header offset
            // so the sidebar and content sit flush (no double gutter).
            maxWidth: '100%',
            overflowX: 'hidden',
          }}
        >
          {children}
        </Box>
      </Box>
      <ScrollToTopButton />
      <Toaster
        position={isSmallMobile ? 'top-center' : 'top-right'}
        toastOptions={{
          duration: 4000,
          style: {
            background: theme.palette.background.paper,
            color: theme.palette.text.primary,
            border: `1px solid ${theme.palette.divider}`,
            borderRadius: '10px',
            fontSize: isSmallMobile ? '0.875rem' : '0.9375rem',
            boxShadow: '0 8px 28px rgba(16,24,40,0.12)',
            maxWidth: isSmallMobile ? '90vw' : '400px',
          },
        }}
      />
    </Box>
  );
};

const Layout: React.FC<LayoutProps> = ({ children }) => (
  <ThemeProvider theme={theme}>
    <LayoutContent>{children}</LayoutContent>
  </ThemeProvider>
);

export default Layout;
