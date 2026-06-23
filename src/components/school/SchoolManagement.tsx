import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
} from '@mui/material';
import {
  Class,
  Book,
  CalendarToday,
  ArrowForward,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const sections = [
  {
    title: 'Classes',
    description: 'Manage class sections, divisions and class teachers.',
    icon: <Class sx={{ fontSize: 40 }} />,
    color: '#0B5FB0',
    path: '/school/classes',
    cta: 'Manage Classes',
  },
  {
    title: 'Subjects',
    description: 'Configure academic subjects, codes and curriculum.',
    icon: <Book sx={{ fontSize: 40 }} />,
    color: '#16A34A',
    path: '/school/subjects',
    cta: 'Manage Subjects',
  },
  {
    title: 'Schedule',
    description: 'Set up class timetables and weekly schedules.',
    icon: <CalendarToday sx={{ fontSize: 40 }} />,
    color: '#CA8A04',
    path: '/school/schedule',
    cta: 'Manage Schedule',
  },
];

const SchoolManagement: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
          School Management
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Manage school-wide settings — classes, subjects and schedules — from one place.
        </Typography>
      </Box>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
          gap: 3,
        }}
      >
        {sections.map((section) => (
          <Card
            key={section.title}
            onClick={() => navigate(section.path)}
            sx={{
              cursor: 'pointer',
              height: '100%',
              transition: 'transform .2s ease, box-shadow .2s ease',
              '&:hover': { transform: 'translateY(-4px)', boxShadow: '0 16px 32px rgba(16,24,40,0.12)' },
            }}
          >
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Box
                  sx={{
                    width: 64,
                    height: 64,
                    borderRadius: 2.5,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    bgcolor: `${section.color}1A`,
                    color: section.color,
                    mr: 2,
                  }}
                >
                  {section.icon}
                </Box>
                <Box>
                  <Typography variant="h5" fontWeight="bold">{section.title}</Typography>
                </Box>
              </Box>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2, minHeight: 40 }}>
                {section.description}
              </Typography>
              <Button
                variant="outlined"
                endIcon={<ArrowForward />}
                fullWidth
                onClick={(e) => { e.stopPropagation(); navigate(section.path); }}
              >
                {section.cta}
              </Button>
            </CardContent>
          </Card>
        ))}
      </Box>
    </Box>
  );
};

export default SchoolManagement;
