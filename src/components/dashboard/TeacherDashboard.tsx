import React, { useState } from 'react';
import {
  Box,
  Grid,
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
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  LinearProgress,
  Badge,
} from '@mui/material';
import {
  Class,
  People,
  Assessment,
  Schedule,
  CheckCircle,
  Cancel,
  Schedule as ScheduleIcon,
  Assignment,
  TrendingUp,
  Notifications,
  MoreVert,
} from '@mui/icons-material';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from 'recharts';

const TeacherDashboard: React.FC = () => {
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
      color: '#f59e0b',
    },
    {
      title: 'Pending Assignments',
      value: '8',
      icon: <Assignment />,
      color: '#ef4444',
    },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
          Teacher Dashboard
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Welcome back! Here's your teaching overview for today.
        </Typography>
      </Box>

      {/* Quick Stats */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {quickStats.map((stat, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Avatar
                    sx={{
                      bgcolor: stat.color,
                      width: 48,
                      height: 48,
                      mr: 2,
                    }}
                  >
                    {stat.icon}
                  </Avatar>
                  <Box>
                    <Typography variant="h4" component="div" fontWeight="bold">
                      {stat.value}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {stat.title}
                    </Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Classes Overview */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} lg={8}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h6" fontWeight="bold">
                  My Classes
                </Typography>
                <Button variant="outlined" size="small">
                  View All Classes
                </Button>
              </Box>
              <Grid container spacing={2}>
                {classes.map((cls) => (
                  <Grid item xs={12} md={4} key={cls.id}>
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
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </Card>
        </Grid>

        {/* Recent Attendance */}
        <Grid item xs={12} lg={4}>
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
        </Grid>
      </Grid>

      {/* Performance Chart */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12}>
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
        </Grid>
      </Grid>

      {/* Upcoming Assignments */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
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
              <Button variant="outlined" fullWidth sx={{ mt: 2 }}>
                Create Assignment
              </Button>
            </CardContent>
          </Card>
        </Grid>

        {/* Quick Actions */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                Quick Actions
              </Typography>
              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <Button
                    variant="outlined"
                    fullWidth
                    startIcon={<Assessment />}
                    sx={{ py: 2 }}
                  >
                    Mark Attendance
                  </Button>
                </Grid>
                <Grid item xs={6}>
                  <Button
                    variant="outlined"
                    fullWidth
                    startIcon={<Assignment />}
                    sx={{ py: 2 }}
                  >
                    Grade Assignments
                  </Button>
                </Grid>
                <Grid item xs={6}>
                  <Button
                    variant="outlined"
                    fullWidth
                    startIcon={<Schedule />}
                    sx={{ py: 2 }}
                  >
                    Schedule Class
                  </Button>
                </Grid>
                <Grid item xs={6}>
                  <Button
                    variant="outlined"
                    fullWidth
                    startIcon={<Notifications />}
                    sx={{ py: 2 }}
                  >
                    Send Message
                  </Button>
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default TeacherDashboard; 