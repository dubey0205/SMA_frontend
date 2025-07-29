import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Alert,
  Container,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Avatar,
  Chip,
  IconButton,
  Pagination,
} from '@mui/material';
import {
  School,
  Add,
  Engineering,
  People,
  MoreVert,
  NavigateBefore,
  NavigateNext,
} from '@mui/icons-material';

const ClassesManagement: React.FC = () => {
  // Mock data for classes
  const classes = [
    {
      id: 1,
      name: 'Grade 10A',
      teacherId: 'TCH001',
      grade: 'Grade 10',
      section: 'Section A',
      students: 3,
      subjects: ['Mathematics', 'Physics', 'Chemistry'],
    },
    {
      id: 2,
      name: 'Grade 9B',
      teacherId: 'TCH002',
      grade: 'Grade 9',
      section: 'Section B',
      students: 3,
      subjects: ['Mathematics', 'Biology', 'History'],
    },
  ];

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
          Classes Management
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ fontSize: '1.1rem' }}>
          Manage class sections, divisions, and academic groups.
        </Typography>
      </Box>

      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Button
          variant="contained"
          startIcon={<Add />}
          sx={{
            background: 'linear-gradient(135deg, #004170 0%, #0056B3 100%)',
            '&:hover': {
              background: 'linear-gradient(135deg, #002E4D 0%, #004170 100%)',
            },
          }}
        >
          Add New Class
        </Button>
      </Box>

      <Card sx={{
        borderRadius: 3,
        background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
        boxShadow: '0 4px 20px rgba(0, 65, 112, 0.1), 0 2px 8px rgba(0, 0, 0, 0.06)',
        border: '1px solid rgba(0, 65, 112, 0.1)',
      }}>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow sx={{ backgroundColor: 'rgba(0, 65, 112, 0.05)' }}>
                <TableCell sx={{ fontWeight: 'bold', color: '#004170' }}>Class</TableCell>
                <TableCell sx={{ fontWeight: 'bold', color: '#004170' }}>Grade & Section</TableCell>
                <TableCell sx={{ fontWeight: 'bold', color: '#004170' }}>Students</TableCell>
                <TableCell sx={{ fontWeight: 'bold', color: '#004170' }}>Subjects</TableCell>
                <TableCell sx={{ fontWeight: 'bold', color: '#004170' }}>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {classes.map((cls) => (
                <TableRow key={cls.id} sx={{ '&:hover': { backgroundColor: 'rgba(0, 65, 112, 0.02)' } }}>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                      <Avatar sx={{ bgcolor: '#004170' }}>
                        <School />
                      </Avatar>
                      <Box>
                        <Typography variant="subtitle1" fontWeight="bold">
                          {cls.name}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Teacher ID: {cls.teacherId}
                        </Typography>
                      </Box>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Chip 
                      label={`${cls.grade} - ${cls.section}`}
                      sx={{ 
                        bgcolor: '#004170',
                        color: 'white',
                        fontWeight: 'bold',
                      }}
                    />
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <People sx={{ color: '#004170' }} />
                      <Box>
                        <Typography variant="body1" fontWeight="bold">
                          {cls.students}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          students
                        </Typography>
                      </Box>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                      {cls.subjects.map((subject, index) => (
                        <Chip
                          key={index}
                          label={subject}
                          size="small"
                          sx={{
                            bgcolor: '#004170',
                            color: 'white',
                            fontSize: '0.75rem',
                            '&:hover': {
                              bgcolor: '#0056B3',
                            },
                          }}
                        />
                      ))}
                    </Box>
                  </TableCell>
                  <TableCell>
                    <IconButton>
                      <MoreVert />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>

      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
        <Pagination 
          count={1} 
          page={1} 
          sx={{
            '& .MuiPaginationItem-root': {
              color: '#004170',
            },
            '& .Mui-selected': {
              bgcolor: '#004170 !important',
              color: 'white !important',
            },
          }}
        />
      </Box>
    </Container>
  );
};

export default ClassesManagement; 