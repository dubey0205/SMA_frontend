import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Avatar,
  Chip,
  Button,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Divider,
  Alert,
  CircularProgress,
  useTheme,
} from '@mui/material';
import {
  Person,
  CalendarToday,
  Assignment,
  TrendingUp,
  Phone,
  Email,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

interface ChildInfo {
  id: string;
  name: string;
  grade: string;
  section: string;
  studentId: string;
  avatar?: string;
  attendance: number;
  averageGrade: string;
  recentAssignments: number;
  contactInfo: {
    phone: string;
    email: string;
  };
}

const ChildrenManagement: React.FC = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const [children, setChildren] = useState<ChildInfo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Simulate API call to fetch children data
    const fetchChildren = async () => {
      try {
        setLoading(true);
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Mock data for parent's children
        const mockChildren: ChildInfo[] = [
          {
            id: '1',
            name: 'Emma Johnson',
            grade: '10',
            section: 'A',
            studentId: 'STU001',
            attendance: 94,
            averageGrade: 'A-',
            recentAssignments: 3,
            contactInfo: {
              phone: '+1234567890',
              email: 'emma.johnson@school.com',
            },
          },
          {
            id: '2',
            name: 'Michael Johnson',
            grade: '8',
            section: 'B',
            studentId: 'STU002',
            attendance: 88,
            averageGrade: 'B+',
            recentAssignments: 5,
            contactInfo: {
              phone: '+1234567891',
              email: 'michael.johnson@school.com',
            },
          },
        ];
        
        setChildren(mockChildren);
      } catch (err) {
        setError('Failed to load children information');
      } finally {
        setLoading(false);
      }
    };

    fetchChildren();
  }, []);

  const getGradeColor = (grade: string) => {
    switch (grade.charAt(0)) {
      case 'A':
        return 'success';
      case 'B':
        return 'primary';
      case 'C':
        return 'warning';
      default:
        return 'error';
    }
  };

  const getAttendanceColor = (attendance: number) => {
    if (attendance >= 90) return 'success';
    if (attendance >= 80) return 'primary';
    if (attendance >= 70) return 'warning';
    return 'error';
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ p: 3 }}>
        <Alert severity="error">{error}</Alert>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
          My Children
        </Typography>
        <Typography variant="body1" color="text.secondary">
          View and manage your children's academic information and progress.
        </Typography>
      </Box>

      {children.length === 0 ? (
        <Card>
          <CardContent sx={{ textAlign: 'center', py: 4 }}>
            <Person sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
            <Typography variant="h6" gutterBottom>
              No Children Found
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Contact the school administration to add your children to your account.
            </Typography>
          </CardContent>
        </Card>
      ) : (
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3 }}>
          {children.map((child) => (
            <Box key={child.id}>
              <Card sx={{ height: '100%' }}>
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                    <Avatar
                      sx={{
                        width: 60,
                        height: 60,
                        bgcolor: theme.palette.primary.main,
                        mr: 2,
                      }}
                    >
                      {child.avatar ? (
                        <img src={child.avatar} alt={child.name} />
                      ) : (
                        <Person sx={{ fontSize: 32 }} />
                      )}
                    </Avatar>
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography variant="h6" fontWeight="bold" gutterBottom>
                        {child.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Student ID: {child.studentId}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Grade {child.grade} - Section {child.section}
                      </Typography>
                    </Box>
                  </Box>

                  <Box sx={{ mb: 3 }}>
                    <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
                      <Box sx={{ textAlign: 'center', p: 2, bgcolor: 'grey.50', borderRadius: 2 }}>
                        <Typography variant="h6" fontWeight="bold" color="primary">
                          {child.attendance}%
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Attendance
                        </Typography>
                        <Chip
                          label={child.attendance >= 90 ? 'Excellent' : child.attendance >= 80 ? 'Good' : 'Needs Improvement'}
                          size="small"
                          color={getAttendanceColor(child.attendance) as any}
                          sx={{ mt: 1 }}
                        />
                      </Box>
                      <Box sx={{ textAlign: 'center', p: 2, bgcolor: 'grey.50', borderRadius: 2 }}>
                        <Typography variant="h6" fontWeight="bold" color="primary">
                          {child.averageGrade}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Average Grade
                        </Typography>
                        <Chip
                          label={child.averageGrade.charAt(0) === 'A' ? 'Excellent' : child.averageGrade.charAt(0) === 'B' ? 'Good' : 'Average'}
                          size="small"
                          color={getGradeColor(child.averageGrade) as any}
                          sx={{ mt: 1 }}
                        />
                      </Box>
                    </Box>
                  </Box>

                  <Box sx={{ mb: 3 }}>
                    <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
                      Recent Activity
                    </Typography>
                    <List dense>
                      <ListItem sx={{ px: 0 }}>
                        <ListItemAvatar>
                          <Assignment sx={{ color: 'primary.main' }} />
                        </ListItemAvatar>
                        <ListItemText
                          primary={`${child.recentAssignments} assignments due this week`}
                          secondary="Check assignments for updates"
                        />
                      </ListItem>
                    </List>
                  </Box>

                  <Divider sx={{ my: 2 }} />

                  <Box>
                    <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
                      Contact Information
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      <Phone sx={{ fontSize: 16, mr: 1, color: 'text.secondary' }} />
                      <Typography variant="body2">{child.contactInfo.phone}</Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Email sx={{ fontSize: 16, mr: 1, color: 'text.secondary' }} />
                      <Typography variant="body2">{child.contactInfo.email}</Typography>
                    </Box>
                  </Box>

                  <Box sx={{ mt: 3, display: 'flex', gap: 1 }}>
                    <Button
                      variant="outlined"
                      size="small"
                      startIcon={<TrendingUp />}
                      fullWidth
                      onClick={() => navigate('/progress')}
                    >
                      View Progress
                    </Button>
                    <Button
                      variant="outlined"
                      size="small"
                      startIcon={<CalendarToday />}
                      fullWidth
                      onClick={() => navigate('/attendance')}
                    >
                      View Attendance
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </Box>
          ))}
        </Box>
      )}
    </Box>
  );
};

export default ChildrenManagement; 