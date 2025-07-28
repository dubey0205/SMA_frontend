import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Alert,
  useTheme,
} from '@mui/material';
import { Message } from '@mui/icons-material';

const Communication: React.FC = () => {
  const theme = useTheme();

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
          Communication
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Stay connected with teachers and school administration.
        </Typography>
      </Box>

      <Card>
        <CardContent sx={{ textAlign: 'center', py: 4 }}>
          <Message sx={{ fontSize: 64, color: 'primary.main', mb: 2 }} />
          <Typography variant="h6" gutterBottom>
            Communication Hub
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            This feature is currently under development. You'll be able to communicate with teachers,
            receive notifications, and stay updated with school announcements.
          </Typography>
          <Alert severity="info" sx={{ maxWidth: 600, mx: 'auto' }}>
            Coming Soon: Direct messaging with teachers, school announcements, event notifications, and parent-teacher meeting scheduling.
          </Alert>
        </CardContent>
      </Card>
    </Box>
  );
};

export default Communication; 