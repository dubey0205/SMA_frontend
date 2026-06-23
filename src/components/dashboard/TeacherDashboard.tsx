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

  const recentAttendance = [
    { student: 'Emma Johnson', status: 'present', time: '9:00 AM' },
    { student: 'Mike Smith', status: 'late', time: '9:05 AM' },
    { student: 'Sarah Wilson', status: 'present', time: '9:00 AM' },
    { student: 'John Davis', status: 'absent', time: '-' },
  ];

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

  const studentPerformance = [
    { month: 'Jan', average: 85, attendance: 92 },
    { month: 'Feb', average: 87, attendance: 89 },
    { month: 'Mar', average: 83, attendance: 94 },
    { month: 'Apr', average: 89, attendance: 91 },
    { month: 'May', average: 86, attendance: 93 },
    { month: 'Jun', average: 88, attendance: 95 },
  ];

  const quickStats = [
    {
      title: 'Total Classes',
      value: '6',
      icon: <Class />,
      color: '#3b82f6',
    },
    {
      title: 'Total Students',
      value: '156',
      icon: <People />,
      color: '#10b981',
    },
    {
      title: 'Average Attendance',
      value: '92.5%',
      icon: <Assessment />,
      color: '#3B82F6',
    },
    {
      title: 'Pending Assignments',
      value: '8',
      icon: <Assignment />,
      color: '#ef4444',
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
              <Button variant="outlined" fullWidth sx={{ mt: 2 }}>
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
                  stroke="#3b82f6"
                  strokeWidth={3}
                  name="Average Grade"
                />
                <Line
                  type="monotone"
                  dataKey="attendance"
                  stroke="#10b981"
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
      <TeacherCertificates />
    </Box>
  );
};

export default TeacherDashboard; 