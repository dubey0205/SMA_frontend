import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Alert,
  Container,
} from '@mui/material';
import {
  Subject,
  Add,
  Engineering,
} from '@mui/icons-material';

const SubjectsManagement: React.FC = () => {
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ mb: 4 }}>
        <Typography 
          variant="h4" 
          component="h1" 
          gutterBottom 
          fontWeight="bold"
          sx={{ 
            background: 'linear-gradient(135deg, #004170 0%, #0056B3 100%)',
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          Subjects Management
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ fontSize: '1.1rem' }}>
          Configure academic subjects, curriculum, and course materials.
        </Typography>
      </Box>

      <Alert 
        severity="info" 
        sx={{ 
          mb: 4,
          background: 'linear-gradient(135deg, #e3f2fd 0%, #f3e5f5 100%)',
          border: '1px solid rgba(0, 65, 112, 0.2)',
          borderRadius: 2,
        }}
      >
        <Typography variant="body1" fontWeight="500">
          Subjects management features are under development. This will include comprehensive tools for managing academic subjects, curriculum, and course materials.
        </Typography>
      </Alert>

      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' }, gap: 4 }}>
        <Card sx={{
          borderRadius: 3,
          background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
          boxShadow: '0 4px 20px rgba(0, 65, 112, 0.1), 0 2px 8px rgba(0, 0, 0, 0.06)',
          border: '1px solid rgba(0, 65, 112, 0.1)',
          transition: 'all 0.3s ease-in-out',
          '&:hover': {
            transform: 'translateY(-4px)',
            boxShadow: '0 12px 30px rgba(0, 65, 112, 0.15), 0 8px 30px rgba(0, 0, 0, 0.1)',
          },
        }}>
          <CardContent sx={{ p: 4, textAlign: 'center' }}>
            <Engineering sx={{ fontSize: 80, color: '#004170', mb: 3, opacity: 0.7 }} />
            <Typography variant="h5" fontWeight="bold" gutterBottom sx={{ color: '#004170' }}>
              Development in Progress
            </Typography>
            <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
              Our team is working hard to bring you comprehensive subject management features.
            </Typography>
            <Button
              variant="outlined"
              startIcon={<Add />}
              sx={{
                borderColor: '#004170',
                color: '#004170',
                '&:hover': {
                  borderColor: '#002E4D',
                  backgroundColor: '#f0f8ff',
                },
              }}
            >
              Coming Soon
            </Button>
          </CardContent>
        </Card>

        <Card sx={{
          borderRadius: 3,
          background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
          boxShadow: '0 4px 20px rgba(0, 65, 112, 0.1), 0 2px 8px rgba(0, 0, 0, 0.06)',
          border: '1px solid rgba(0, 65, 112, 0.1)',
          transition: 'all 0.3s ease-in-out',
          '&:hover': {
            transform: 'translateY(-4px)',
            boxShadow: '0 12px 30px rgba(0, 65, 112, 0.15), 0 8px 30px rgba(0, 0, 0, 0.1)',
          },
        }}>
          <CardContent sx={{ p: 4 }}>
            <Typography variant="h6" fontWeight="bold" gutterBottom sx={{ color: '#004170' }}>
              Planned Features
            </Typography>
            <Box component="ul" sx={{ pl: 2 }}>
              <Typography component="li" variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                Create and manage academic subjects
              </Typography>
              <Typography component="li" variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                Curriculum planning and mapping
              </Typography>
              <Typography component="li" variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                Subject-wise teacher assignments
              </Typography>
              <Typography component="li" variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                Course material management
              </Typography>
              <Typography component="li" variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                Subject prerequisites and dependencies
              </Typography>
            </Box>
          </CardContent>
        </Card>
      </Box>
    </Container>
  );
};

export default SubjectsManagement; 