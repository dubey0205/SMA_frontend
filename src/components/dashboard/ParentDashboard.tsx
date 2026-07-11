import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Avatar,
  Button,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tabs,
  Tab,
  Chip,
} from '@mui/material';
import { alpha } from '@mui/material/styles';
import {
  People,
  Payment,
  Assessment,
  Grade,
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
import { useNavigate } from 'react-router-dom';
import { formatINR } from '../../utils/format';
import AnnouncementsCard from '../common/AnnouncementsCard';

const ParentDashboard: React.FC = () => {
  const navigate = useNavigate();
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

  const activeChild = children.find((c) => c.id === selectedChild) ?? children[0];

  // Per-child datasets so switching the selected child actually changes the
  // charts and grades below (previously the selection only moved a highlight).
  const performanceByChild: Record<string, Array<{ month: string; gpa: number; attendance: number }>> = {
    '1': [
      { month: 'Jan', gpa: 3.7, attendance: 92 },
      { month: 'Feb', gpa: 3.8, attendance: 89 },
      { month: 'Mar', gpa: 3.6, attendance: 94 },
      { month: 'Apr', gpa: 3.9, attendance: 91 },
      { month: 'May', gpa: 3.8, attendance: 93 },
      { month: 'Jun', gpa: 3.8, attendance: 94 },
    ],
    '2': [
      { month: 'Jan', gpa: 3.5, attendance: 88 },
      { month: 'Feb', gpa: 3.6, attendance: 90 },
      { month: 'Mar', gpa: 3.5, attendance: 87 },
      { month: 'Apr', gpa: 3.7, attendance: 92 },
      { month: 'May', gpa: 3.6, attendance: 91 },
      { month: 'Jun', gpa: 3.6, attendance: 91 },
    ],
  };
  const academicPerformance = performanceByChild[selectedChild] ?? performanceByChild['1'];

  const feePayments = [
    { month: 'Jan', paid: 500, pending: 0 },
    { month: 'Feb', paid: 500, pending: 0 },
    { month: 'Mar', paid: 500, pending: 0 },
    { month: 'Apr', paid: 500, pending: 0 },
    { month: 'May', paid: 500, pending: 0 },
    { month: 'Jun', paid: 500, pending: 100 },
  ];

  const gradesByChild: Record<string, Array<{ subject: string; grade: string; percentage: number; date: string }>> = {
    '1': [
      { subject: 'Mathematics', grade: 'A+', percentage: 95, date: '2 days ago' },
      { subject: 'Physics', grade: 'A', percentage: 88, date: '1 week ago' },
      { subject: 'Chemistry', grade: 'B+', percentage: 82, date: '1 week ago' },
      { subject: 'English', grade: 'A-', percentage: 87, date: '2 weeks ago' },
    ],
    '2': [
      { subject: 'Mathematics', grade: 'B+', percentage: 84, date: '3 days ago' },
      { subject: 'Science', grade: 'A-', percentage: 86, date: '1 week ago' },
      { subject: 'Social Studies', grade: 'B', percentage: 79, date: '1 week ago' },
      { subject: 'English', grade: 'A', percentage: 89, date: '2 weeks ago' },
    ],
  };
  const recentGrades = gradesByChild[selectedChild] ?? gradesByChild['1'];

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
      dueDate: '2026-01-15',
      status: 'paid',
      paymentDate: '2026-01-10',
    },
    {
      id: '2',
      type: 'Transport Fee',
      amount: 200,
      dueDate: '2026-02-15',
      status: 'paid',
      paymentDate: '2026-02-12',
    },
    {
      id: '3',
      type: 'Tuition Fee',
      amount: 500,
      dueDate: '2026-03-15',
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
      title: `GPA · ${activeChild.name.split(' ')[0]}`,
      value: activeChild.gpa.toFixed(1),
      icon: <Grade />,
      color: '#10b981',
    },
    {
      title: `Attendance · ${activeChild.name.split(' ')[0]}`,
      value: `${activeChild.attendance}%`,
      icon: <Assessment />,
      color: '#3B82F6',
    },
    {
      title: 'Pending Fees',
      value: '₹500',
      icon: <Payment />,
      color: '#ef4444',
    },
  ];

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    event.preventDefault();
    setTabValue(newValue);
  };

  return (
    <Box sx={{ p: { xs: 2, sm: 3 } }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Parent Dashboard
        </Typography>
        <Typography variant="body1">
          Welcome back! Here's an overview of your children's academic progress.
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

      {/* Children Overview */}
      <Box sx={{ mb: 4 }}>
        <Card>
          <CardContent>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              My Children
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
              {children.map((child) => (
                <Box key={child.id} sx={{ flex: '1 1 300px', minWidth: 0 }}>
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
                      <Box sx={{ display: 'flex', gap: 2 }}>
                        <Box sx={{ flex: 1, textAlign: 'center' }}>
                          <Typography variant="h5" fontWeight="bold" color="primary.main">
                            {child.gpa}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            GPA
                          </Typography>
                        </Box>
                        <Box sx={{ flex: 1, textAlign: 'center' }}>
                          <Typography variant="h5" fontWeight="bold" color="success.main">
                            {child.attendance}%
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            Attendance
                          </Typography>
                        </Box>
                      </Box>
                    </CardContent>
                  </Card>
                </Box>
              ))}
            </Box>
          </CardContent>
        </Card>
      </Box>

      {/* Academic Performance Chart */}
      <Box sx={{ mb: 4 }}>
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
      </Box>

      {/* Fee Payments Chart */}
      <Box sx={{ mb: 4 }}>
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
                <Bar dataKey="pending" fill="#3B82F6" name="Pending" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </Box>

      {/* Detailed Information Tabs */}
      <Box>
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
                            {formatINR(fee.amount)}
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
      </Box>

      <Button
        variant="outlined"
        fullWidth
        startIcon={<Assessment />}
        onClick={() => navigate('/progress')}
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
        View Academic Progress
      </Button>

      <Box sx={{ mt: 3 }}>
        <AnnouncementsCard />
      </Box>
    </Box>
  );
};

export default ParentDashboard; 