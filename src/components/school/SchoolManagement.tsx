import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Alert,
  Button,
} from '@mui/material';
import {
  Class,
  Book,
  CalendarToday,
  Add,
} from '@mui/icons-material';

const SchoolManagement: React.FC = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
          School Management
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Manage school-wide settings, classes, subjects, and schedules.
        </Typography>
      </Box>

      <Alert severity="info" sx={{ mb: 3 }}>
        School management features are under development. This will include comprehensive school administration tools.
      </Alert>

      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
        <Box sx={{ flex: '1 1 300px', minWidth: 0 }}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Class sx={{ fontSize: 40, color: 'primary.main', mr: 2 }} />
                <Box>
                  <Typography variant="h5" fontWeight="bold">
                    Classes
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Manage class sections and divisions
                  </Typography>
                </Box>
              </Box>
              <Button
                variant="outlined"
                startIcon={<Add />}
                fullWidth
                sx={{ mt: 2 }}
              >
                Manage Classes
              </Button>
            </CardContent>
          </Card>
        </Box>

        <Box sx={{ flex: '1 1 300px', minWidth: 0 }}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Book sx={{ fontSize: 40, color: 'success.main', mr: 2 }} />
                <Box>
                  <Typography variant="h5" fontWeight="bold">
                    Subjects
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Configure academic subjects and curriculum
                  </Typography>
                </Box>
              </Box>
              <Button
                variant="outlined"
                startIcon={<Add />}
                fullWidth
                sx={{ mt: 2 }}
              >
                Manage Subjects
              </Button>
            </CardContent>
          </Card>
        </Box>

        <Box sx={{ flex: '1 1 300px', minWidth: 0 }}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <CalendarToday sx={{ fontSize: 40, color: 'warning.main', mr: 2 }} />
                <Box>
                  <Typography variant="h5" fontWeight="bold">
                    Schedule
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Set up class timetables and schedules
                  </Typography>
                </Box>
              </Box>
              <Button
                variant="outlined"
                startIcon={<Add />}
                fullWidth
                sx={{ mt: 2 }}
              >
                Manage Schedule
              </Button>
            </CardContent>
          </Card>
        </Box>
      </Box>

      <Box sx={{ mt: 4 }}>
        <Card>
          <CardContent>
            <Typography variant="h6" gutterBottom fontWeight="bold">
              Coming Soon
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Advanced school management features including:
            </Typography>
            <Box component="ul" sx={{ mt: 1, pl: 2 }}>
              <Typography component="li" variant="body2" color="text.secondary">
                Class section management
              </Typography>
              <Typography component="li" variant="body2" color="text.secondary">
                Subject curriculum planning
              </Typography>
              <Typography component="li" variant="body2" color="text.secondary">
                Timetable generation and optimization
              </Typography>
              <Typography component="li" variant="body2" color="text.secondary">
                Room allocation and management
              </Typography>
              <Typography component="li" variant="body2" color="text.secondary">
                Academic calendar configuration
              </Typography>
            </Box>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
};

export default SchoolManagement; 