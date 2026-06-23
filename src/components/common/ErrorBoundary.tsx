import React from 'react';
import { Box, Button, Typography } from '@mui/material';
import { ErrorOutline, Refresh } from '@mui/icons-material';

interface ErrorBoundaryState {
  hasError: boolean;
  error?: Error;
}

/**
 * Root-level error boundary so an unexpected render error shows a friendly
 * recovery screen instead of a blank page during a demo.
 */
class ErrorBoundary extends React.Component<{ children: React.ReactNode }, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    // Kept for debugging; surfaces in the console only.
    console.error('Unhandled UI error:', error, info);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: undefined });
    window.location.assign('/');
  };

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <Box
        sx={{
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          gap: 2,
          p: 3,
          bgcolor: 'grey.50',
        }}
      >
        <ErrorOutline sx={{ fontSize: 64, color: 'error.main' }} />
        <Typography variant="h5" fontWeight={700}>
          Something went wrong
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 420 }}>
          An unexpected error occurred. You can return to the homepage and continue.
        </Typography>
        <Button variant="contained" startIcon={<Refresh />} onClick={this.handleReset} sx={{ mt: 1 }}>
          Back to Home
        </Button>
      </Box>
    );
  }
}

export default ErrorBoundary;
