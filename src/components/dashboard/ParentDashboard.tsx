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
  LinearProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Tabs,
  Tab,
  Badge,
} from '@mui/material';
import {
  People,
  Payment,
  Assessment,
  School,
  TrendingUp,
  TrendingDown,
  Receipt,
  Message,
  Schedule,
  Grade,
  Warning,
  CheckCircle,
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
  PieChart,
  Pie,
  Cell,
} from 'recharts';

const ParentDashboard: React.FC = () => {
  const [selectedChild, setSelectedChild] = useState('1');
  const [tabValue, setTabValue] = useState(0);

  // Mock data
  const children = [
    {
      id: '1',
      name: 'Emma Johnson',
      grade: 'Grade 10',
      age: 15,
      avatar: 'EJ',
      gpa: 3.8,
      attendance: 94,
    },
    {
      id: '2',
      name: 'Mike Johnson',
      grade: 'Grade 8',
      age: 13,
      avatar: 'MJ',
      gpa: 3.6,
      attendance: 91,
    },
  ];

  const academicPerformance = [
    { month: 'Jan', gpa: 3.7, attendance: 92 },
    { month: 'Feb', gpa: 3.8, attendance: 89 },
    { month: 'Mar', gpa: 3.6, attendance: 94 },
    { month: 'Apr', gpa: 3.9, attendance: 91 },
    { month: 'May', gpa: 3.8, attendance: 93 },
    { month: 'Jun', gpa: 3.8, attendance: 94 },
  ];

  const feePayments = [
    { month: 'Jan', paid: 500, pending: 0 },
    { month: 'Feb', paid: 500, pending: 0 },
    { month: 'Mar', paid: 500, pending: 0 },
    { month: 'Apr', paid: 500, pending: 0 },
    { month: 'May', paid: 500, pending: 0 },
    { month: 'Jun', paid: 500, pending: 100 },
  ];

  const recentGrades = [
    { subject: 'Mathematics', grade: 'A+', percentage: 95, date: '2 days ago' },
    { subject: 'Physics', grade: 'A', percentage: 88, date: '1 week ago' },
    { subject: 'Chemistry', grade: 'B+', percentage: 82, date: '1 week ago' },
    { subject: 'English', grade: 'A-', percentage: 87, date: '2 weeks ago' },
  ];

  const upcomingExams = [
    {
      id: '1',
      subject: 'Mathematics',
      title: 'Algebra Quiz',
      date: 'Tomorrow',
      time: '2:00 PM',
    },
    {
      id: '2',
      subject: 'Physics',
      title: 'Mid-term Exam',
      date: 'Next Week',
      time: '10:00 AM',
    },
  ];

  const feeHistory = [
    {
      id: '1',
      type: 'Tuition Fee',
      amount: 500,
      dueDate: '2024-01-15',
      status: 'paid',
      paymentDate: '2024-01-10',
    },
    {
      id: '2',
      type: 'Transport Fee',
      amount: 200,
      dueDate: '2024-02-15',
      status: 'paid',
      paymentDate: '2024-02-12',
    },
    {
      id: '3',
      type: 'Tuition Fee',
      amount: 500,
      dueDate: '2024-03-15',
      status: 'pending',
      paymentDate: null,
    },
  ];

  const quickStats = [
    {
      title: 'Total Children',
      value: children.length.toString(),
      icon: <People />,
      color: '#3b82f6',
    },
    {
      title: 'Average GPA',
      value: '3.7',
      icon: <Grade />,
      color: '#10b981',
    },
    {
      title: 'Average Attendance',
      value: '92.5%',
      icon: <Assessment />,
      color: '#f59e0b',
    },
    {
      title: 'Pending Fees',
      value: '$100',
      icon: <Payment />,
      color: '#ef4444',
    },
  ];

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
          Parent Dashboard
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Welcome back! Here's an overview of your children's academic progress.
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

      {/* Children Overview */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                My Children
              </Typography>
              <Grid container spacing={2}>
                {children.map((child) => (
                  <Grid item xs={12} md={6} key={child.id}>
                    <Card
                      variant="outlined"
                      sx={{
                        cursor: 'pointer',
                        borderColor: selectedChild === child.id ? 'primary.main' : 'divider',
                        '&:hover': { borderColor: 'primary.main' },
                      }}
                      onClick={() => setSelectedChild(child.id)}
                    >
                      <CardContent>
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                          <Avatar
                            sx={{
                              bgcolor: 'primary.main',
                              width: 56,
                              height: 56,
                              mr: 2,
                              fontSize: '1.25rem',
                            }}
                          >
                            {child.avatar}
                          </Avatar>
                          <Box sx={{ flexGrow: 1 }}>
                            <Typography variant="h6" fontWeight="bold">
                              {child.name}
                            </Typography>
                            <Typography variant="body2" color="text.secondary">
                              {child.grade} • Age {child.age}
                            </Typography>
                          </Box>
                        </Box>
                        <Grid container spacing={2}>
                          <Grid item xs={6}>
                            <Box sx={{ textAlign: 'center' }}>
                              <Typography variant="h5" fontWeight="bold" color="primary.main">
                                {child.gpa}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                GPA
                              </Typography>
                            </Box>
                          </Grid>
                          <Grid item xs={6}>
                            <Box sx={{ textAlign: 'center' }}>
                              <Typography variant="h5" fontWeight="bold" color="success.main">
                                {child.attendance}%
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                Attendance
                              </Typography>
                            </Box>
                          </Grid>
                        </Grid>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Academic Performance Chart */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                Academic Performance Overview
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={academicPerformance}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="gpa"
                    stroke="#3b82f6"
                    strokeWidth={3}
                    name="GPA"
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

      {/* Fee Payments Chart */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                Fee Payment Overview
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={feePayments}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="paid" fill="#10b981" name="Paid" />
                  <Bar dataKey="pending" fill="#f59e0b" name="Pending" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Detailed Information Tabs */}
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
                <Tabs value={tabValue} onChange={handleTabChange}>
                  <Tab label="Recent Grades" />
                  <Tab label="Upcoming Exams" />
                  <Tab label="Fee History" />
                </Tabs>
              </Box>

              {/* Recent Grades Tab */}
              {tabValue === 0 && (
                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell>Subject</TableCell>
                        <TableCell>Grade</TableCell>
                        <TableCell>Percentage</TableCell>
                        <TableCell>Date</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {recentGrades.map((grade) => (
                        <TableRow key={grade.subject}>
                          <TableCell>
                            <Typography variant="body2" fontWeight="bold">
                              {grade.subject}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Chip
                              label={grade.grade}
                              size="small"
                              sx={{
                                bgcolor: grade.percentage >= 90 ? '#10b981' : '#3b82f6',
                                color: 'white',
                                fontWeight: 'bold',
                              }}
                            />
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2" fontWeight="bold">
                              {grade.percentage}%
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2" color="text.secondary">
                              {grade.date}
                            </Typography>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              )}

              {/* Upcoming Exams Tab */}
              {tabValue === 1 && (
                <List>
                  {upcomingExams.map((exam) => (
                    <ListItem key={exam.id} sx={{ px: 0 }}>
                      <ListItemAvatar>
                        <Avatar sx={{ bgcolor: 'warning.main' }}>
                          <Assessment />
                        </Avatar>
                      </ListItemAvatar>
                      <ListItemText
                        primary={exam.title}
                        secondary={`${exam.subject} • ${exam.date} at ${exam.time}`}
                      />
                      <Chip
                        label="Upcoming"
                        size="small"
                        color="warning"
                        variant="outlined"
                      />
                    </ListItem>
                  ))}
                </List>
              )}

              {/* Fee History Tab */}
              {tabValue === 2 && (
                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell>Fee Type</TableCell>
                        <TableCell>Amount</TableCell>
                        <TableCell>Due Date</TableCell>
                        <TableCell>Status</TableCell>
                        <TableCell>Payment Date</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {feeHistory.map((fee) => (
                        <TableRow key={fee.id}>
                          <TableCell>
                            <Typography variant="body2" fontWeight="bold">
                              {fee.type}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2" fontWeight="bold">
                              ${fee.amount}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2" color="text.secondary">
                              {new Date(fee.dueDate).toLocaleDateString()}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Chip
                              label={fee.status}
                              size="small"
                              color={fee.status === 'paid' ? 'success' : 'warning'}
                              variant="outlined"
                            />
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2" color="text.secondary">
                              {fee.paymentDate ? new Date(fee.paymentDate).toLocaleDateString() : '-'}
                            </Typography>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default ParentDashboard; 