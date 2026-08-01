import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Avatar,
  Button,
  Chip,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  ListItemSecondaryAction,
  LinearProgress,
} from '@mui/material';
import { alpha } from '@mui/material/styles';
import {
  Class,
  People,
  Assessment,
  Schedule,
  Schedule as ScheduleIcon,
  Assignment,
  Notifications,
} from '@mui/icons-material';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { useNavigate } from 'react-router-dom';
import TeacherCertificates from '../teachers/TeacherCertificates';
import AnnouncementsCard from '../common/AnnouncementsCard';
import { BRAND } from '../../config/brandColors';

const TeacherDashboard: React.FC = () => {
  const navigate = useNavigate();
  const [selectedClass, setSelectedClass] = useState('1');

  // Mock data
  const classes = [
    {
      id: '1',
      name: 'Grade 10A',
      subject: 'Mathematics',
      students: 32,
      attendance: 94,
      nextClass: 'Today, 2:00 PM',
    },
    {
      id: '2',
      name: 'Grade 9B',
      subject: 'Physics',
      students: 28,
      attendance: 89,
      nextClass: 'Tomorrow, 10:00 AM',
    },
    {
      id: '3',
      name: 'Grade 11C',
      subject: 'Chemistry',
      students: 25,
      attendance: 96,
      nextClass: 'Today, 4:00 PM',
    },
  ];

  const activeClass = classes.find((c) => c.id === selectedClass) ?? classes[0];

  // Per-class datasets so picking a class actually updates the attendance list
  // and the performance chart (previously the pick only moved a highlight).
  const attendanceByClass: Record<string, Array<{ student: string; status: string; time: string }>> = {
    '1': [
      { student: 'Vivaan Reddy', status: 'present', time: '9:00 AM' },
      { student: 'Ishaan Gupta', status: 'late', time: '9:05 AM' },
      { student: 'Diya Menon', status: 'present', time: '9:00 AM' },
      { student: 'Kabir Nair', status: 'absent', time: '-' },
    ],
    '2': [
      { student: 'Aditya Rao', status: 'present', time: '10:00 AM' },
      { student: 'Neha Kapoor', status: 'present', time: '10:00 AM' },
      { student: 'Rohan Mehta', status: 'absent', time: '-' },
      { student: 'Priya Nair', status: 'late', time: '10:07 AM' },
    ],
    '3': [
      { student: 'Isha Verma', status: 'present', time: '4:00 PM' },
      { student: 'Karan Shah', status: 'present', time: '4:00 PM' },
      { student: 'Ananya Das', status: 'present', time: '4:00 PM' },
      { student: 'Vivek Iyer', status: 'late', time: '4:06 PM' },
    ],
  };
  const recentAttendance = attendanceByClass[selectedClass] ?? attendanceByClass['1'];

  const upcomingAssignments = [
    {
      id: '1',
      title: 'Algebra Quiz',
      class: 'Grade 10A',
      dueDate: 'Tomorrow',
      submissions: 28,
      total: 32,
    },
    {
      id: '2',
      title: 'Physics Lab Report',
      class: 'Grade 9B',
      dueDate: 'Next Week',
      submissions: 15,
      total: 28,
    },
  ];

  const performanceByClass: Record<string, Array<{ month: string; average: number; attendance: number }>> = {
    '1': [
      { month: 'Feb', average: 85, attendance: 92 },
      { month: 'Mar', average: 87, attendance: 89 },
      { month: 'Apr', average: 83, attendance: 94 },
      { month: 'May', average: 89, attendance: 91 },
      { month: 'Jun', average: 86, attendance: 93 },
      { month: 'Jul', average: 88, attendance: 94 },
    ],
    '2': [
      { month: 'Feb', average: 78, attendance: 86 },
      { month: 'Mar', average: 80, attendance: 88 },
      { month: 'Apr', average: 79, attendance: 85 },
      { month: 'May', average: 82, attendance: 90 },
      { month: 'Jun', average: 81, attendance: 88 },
      { month: 'Jul', average: 83, attendance: 89 },
    ],
    '3': [
      { month: 'Feb', average: 90, attendance: 95 },
      { month: 'Mar', average: 91, attendance: 96 },
      { month: 'Apr', average: 89, attendance: 94 },
      { month: 'May', average: 92, attendance: 97 },
      { month: 'Jun', average: 91, attendance: 95 },
      { month: 'Jul', average: 93, attendance: 96 },
    ],
  };
  const studentPerformance = performanceByClass[selectedClass] ?? performanceByClass['1'];

  const quickStats = [
    {
      title: 'Total Classes',
      value: '6',
      icon: <Class />,
      color: BRAND.blue,
    },
    {
      title: `Students · ${activeClass.name}`,
      value: activeClass.students.toString(),
      icon: <People />,
      color: BRAND.green,
    },
    {
      title: `Attendance · ${activeClass.name}`,
      value: `${activeClass.attendance}%`,
      icon: <Assessment />,
      color: BRAND.navy,
    },
    {
      title: 'Pending Assignments',
      value: '8',
      icon: <Assignment />,
      color: BRAND.amber,
    },
  ];

  return (
    <Box sx={{ p: { xs: 2, sm: 3 } }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Teacher Dashboard
        </Typography>
        <Typography variant="body1">
          Welcome back! Here's your teaching overview for today.
        </Typography>
      </Box>

      {/* Quick Stats */}
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2.5, mb: 3 }}>
        {quickStats.map((stat, index) => (
          <Box key={index} sx={{ flex: '1 1 220px', minWidth: 0 }}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Box
                    sx={{
                      width: 44,
                      height: 44,
                      borderRadius: 2.5,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      bgcolor: alpha(stat.color, 0.12),
                      color: stat.color,
                    }}
                  >
                    {stat.icon}
                  </Box>
                  <Box sx={{ minWidth: 0 }}>
                    <Typography variant="h4" component="div">
                      {stat.value}
                    </Typography>
                    <Typography variant="body2">{stat.title}</Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Box>
        ))}
      </Box>



      {/* Classes Overview */}
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, mb: 4 }}>
        <Box sx={{ flex: '1 1 600px', minWidth: 0 }}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h6" fontWeight="bold">
                  My Classes
                </Typography>
                <Button variant="outlined" size="small" onClick={() => navigate('/classes')}>
                  View All Classes
                </Button>
              </Box>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
                {classes.map((cls) => (
                  <Box key={cls.id} sx={{ flex: '1 1 300px', minWidth: 0 }}>
                    <Card
                      variant="outlined"
                      sx={{
                        cursor: 'pointer',
                        borderColor: selectedClass === cls.id ? 'primary.main' : 'divider',
                        '&:hover': { borderColor: 'primary.main' },
                      }}
                      onClick={() => setSelectedClass(cls.id)}
                    >
                      <CardContent>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                          <Avatar sx={{ bgcolor: 'primary.main', mr: 2 }}>
                            <Class />
                          </Avatar>
                          <Box>
                            <Typography variant="subtitle1" fontWeight="bold">
                              {cls.name}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              {cls.subject}
                            </Typography>
                          </Box>
                        </Box>
                        <Box sx={{ mb: 2 }}>
                          <Typography variant="body2" color="text.secondary">
                            Students: {cls.students}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            Attendance: {cls.attendance}%
                          </Typography>
                        </Box>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <ScheduleIcon sx={{ fontSize: 16, mr: 1, color: 'text.secondary' }} />
                          <Typography variant="caption" color="text.secondary">
                            {cls.nextClass}
                          </Typography>
                        </Box>
                      </CardContent>
                    </Card>
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Box>

        {/* Recent Attendance */}
        <Box sx={{ flex: '1 1 300px', minWidth: 0 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                Recent Attendance
              </Typography>
              <List>
                {recentAttendance.map((item, index) => (
                  <ListItem key={index} sx={{ px: 0 }}>
                    <ListItemAvatar>
                      <Avatar sx={{ width: 32, height: 32, fontSize: '0.75rem' }}>
                        {item.student.split(' ').map(n => n[0]).join('')}
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={item.student}
                      secondary={item.time}
                    />
                    <ListItemSecondaryAction>
                      <Chip
                        label={item.status}
                        size="small"
                        color={
                          item.status === 'present' ? 'success' :
                          item.status === 'late' ? 'warning' : 'error'
                        }
                        variant="outlined"
                      />
                    </ListItemSecondaryAction>
                  </ListItem>
                ))}
              </List>
              <Button variant="outlined" fullWidth sx={{ mt: 2 }} onClick={() => navigate('/attendance')}>
                Mark Attendance
              </Button>
            </CardContent>
          </Card>
        </Box>
      </Box>

      {/* Performance Chart */}
      <Box sx={{ mb: 4 }}>
        <Card>
          <CardContent>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Class Performance Overview
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={studentPerformance}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="average"
                  stroke={BRAND.blue}
                  strokeWidth={3}
                  name="Average Grade"
                />
                <Line
                  type="monotone"
                  dataKey="attendance"
                  stroke={BRAND.green}
                  strokeWidth={3}
                  name="Attendance %"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </Box>

      {/* Upcoming Assignments */}
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
        <Box sx={{ flex: '1 1 400px', minWidth: 0 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                Upcoming Assignments
              </Typography>
              <List>
                {upcomingAssignments.map((assignment) => (
                  <ListItem key={assignment.id} sx={{ px: 0 }}>
                    <ListItemAvatar>
                      <Avatar sx={{ bgcolor: 'primary.main' }}>
                        <Assignment />
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={assignment.title}
                      secondary={`${assignment.class} • Due: ${assignment.dueDate}`}
                    />
                    <ListItemSecondaryAction>
                      <Box sx={{ textAlign: 'right' }}>
                        <Typography variant="body2" color="text.secondary">
                          {assignment.submissions}/{assignment.total} submitted
                        </Typography>
                        <LinearProgress
                          variant="determinate"
                          value={(assignment.submissions / assignment.total) * 100}
                          sx={{ width: 60, mt: 0.5 }}
                        />
                      </Box>
                    </ListItemSecondaryAction>
                  </ListItem>
                ))}
              </List>
              <Button variant="outlined" fullWidth sx={{ mt: 2 }} onClick={() => navigate('/assignments')}>
                Create Assignment
              </Button>
            </CardContent>
          </Card>
        </Box>

        {/* Quick Actions */}
        <Box sx={{ flex: '1 1 400px', minWidth: 0 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                Quick Actions
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
                <Box sx={{ flex: '1 1 150px', minWidth: 0 }}>
                  <Button
                    variant="outlined"
                    fullWidth
                    startIcon={<Assessment />}
                    onClick={() => navigate('/attendance')}
                    sx={{
                      py: 2,
                      backgroundColor: '#fff',
                      color: 'primary.main',
                      borderColor: 'primary.main',
                      fontWeight: 600,
                      boxShadow: '0 2px 8px rgba(27,38,59,0.06)',
                      '&:hover': {
                        backgroundColor: '#e3f0ff',
                        borderColor: 'primary.dark',
                      },
                    }}
                  >
                    Mark Attendance
                  </Button>
                </Box>
                <Box sx={{ flex: '1 1 150px', minWidth: 0 }}>
                  <Button
                    variant="outlined"
                    fullWidth
                    startIcon={<Assignment />}
                    onClick={() => navigate('/grades')}
                    sx={{ py: 2 }}
                  >
                    Grade Assignments
                  </Button>
                </Box>
                <Box sx={{ flex: '1 1 150px', minWidth: 0 }}>
                  <Button
                    variant="outlined"
                    fullWidth
                    startIcon={<Schedule />}
                    onClick={() => navigate('/schedule')}
                    sx={{ py: 2 }}
                  >
                    Schedule Class
                  </Button>
                </Box>
                <Box sx={{ flex: '1 1 150px', minWidth: 0 }}>
                  <Button
                    variant="outlined"
                    fullWidth
                    startIcon={<Notifications />}
                    onClick={() => navigate('/communication')}
                    sx={{ py: 2 }}
                  >
                    Send Message
                  </Button>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Box>
      </Box>
      <Box sx={{ mt: 3 }}>
        <AnnouncementsCard />
      </Box>
      <TeacherCertificates />
    </Box>
  );
};

export default TeacherDashboard; 