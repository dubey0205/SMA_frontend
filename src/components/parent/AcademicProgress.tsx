import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Alert,
  useTheme,
} from '@mui/material';
import { TrendingUp } from '@mui/icons-material';

const AcademicProgress: React.FC = () => {
  const theme = useTheme();

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
          Academic Progress
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Track your children's academic performance and progress over time.
        </Typography>
      </Box>

      <Card>
        <CardContent sx={{ textAlign: 'center', py: 4 }}>
          <TrendingUp sx={{ fontSize: 64, color: 'primary.main', mb: 2 }} />
          <Typography variant="h6" gutterBottom>
            Academic Progress Tracking
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            This feature is currently under development. You'll be able to view detailed academic progress,
            grade trends, and performance analytics for your children.
          </Typography>
          <Alert severity="info" sx={{ maxWidth: 600, mx: 'auto' }}>
            Coming Soon: Interactive charts, grade history, subject-wise performance analysis, and progress reports.
          </Alert>
        </CardContent>
      </Card>
    </Box>
  );
};

export default AcademicProgress; 