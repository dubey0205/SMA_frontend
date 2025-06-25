import React from 'react';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Avatar,
  LinearProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  IconButton,
  Button,
} from '@mui/material';
import {
  People,
  School,
  Assessment,
  Payment,
  TrendingUp,
  TrendingDown,
  MoreVert,
  Add,
} from '@mui/icons-material';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from 'recharts';

const AdminDashboard: React.FC = () => {
  // Mock data for charts
  const attendanceData = [
    { month: 'Jan', present: 95, absent: 5 },
    { month: 'Feb', present: 92, absent: 8 },
    { month: 'Mar', present: 88, absent: 12 },
    { month: 'Apr', present: 94, absent: 6 },
    { month: 'May', present: 91, absent: 9 },
    { month: 'Jun', present: 96, absent: 4 },
  ];

  const feeCollectionData = [
    { month: 'Jan', collected: 45000, pending: 5000 },
    { month: 'Feb', collected: 48000, pending: 2000 },
    { month: 'Mar', collected: 42000, pending: 8000 },
    { month: 'Apr', collected: 46000, pending: 4000 },
    { month: 'May', collected: 44000, pending: 6000 },
    { month: 'Jun', collected: 50000, pending: 0 },
  ];

  const gradeDistribution = [
    { name: 'A+', value: 25, color: '#10b981' },
    { name: 'A', value: 35, color: '#3b82f6' },
    { name: 'B+', value: 20, color: '#f59e0b' },
    { name: 'B', value: 15, color: '#ef4444' },
    { name: 'C', value: 5, color: '#8b5cf6' },
  ];

  const recentActivities = [
    {
      id: '1',
      type: 'New Student',
      description: 'Emma Johnson enrolled in Grade 10',
      timestamp: '2 hours ago',
      status: 'completed',
    },
    {
      id: '2',
      type: 'Fee Payment',
      description: 'Payment received from Mike Smith',
      timestamp: '4 hours ago',
      status: 'completed',
    },
    {
      id: '3',
      type: 'Exam Result',
      description: 'Mid-term results published',
      timestamp: '1 day ago',
      status: 'completed',
    },
    {
      id: '4',
      type: 'Attendance',
      description: 'Daily attendance marked',
      timestamp: '2 days ago',
      status: 'completed',
    },
  ];

  const statsCards = [
    {
      title: 'Total Students',
      value: '1,234',
      change: '+12%',
      changeType: 'increase',
      icon: <People />,
      color: '#3b82f6',
    },
    {
      title: 'Total Teachers',
      value: '89',
      change: '+5%',
      changeType: 'increase',
      icon: <School />,
      color: '#10b981',
    },
    {
      title: 'Attendance Rate',
      value: '94.2%',
      change: '+2.1%',
      changeType: 'increase',
      icon: <Assessment />,
      color: '#f59e0b',
    },
    {
      title: 'Fee Collection',
      value: '$275,000',
      change: '+8.5%',
      changeType: 'increase',
      icon: <Payment />,
      color: '#ef4444',
    },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
          Admin Dashboard
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Welcome back! Here's what's happening in your school today.
        </Typography>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {statsCards.map((card, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Avatar
                    sx={{
                      bgcolor: card.color,
                      width: 48,
                      height: 48,
                      mr: 2,
                    }}
                  >
                    {card.icon}
                  </Avatar>
                  <Box sx={{ flexGrow: 1 }}>
                    <Typography variant="h4" component="div" fontWeight="bold">
                      {card.value}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {card.title}
                    </Typography>
                  </Box>
                  <IconButton size="small">
                    <MoreVert />
                  </IconButton>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  {card.changeType === 'increase' ? (
                    <TrendingUp sx={{ color: 'success.main', mr: 1, fontSize: 16 }} />
                  ) : (
                    <TrendingDown sx={{ color: 'error.main', mr: 1, fontSize: 16 }} />
                  )}
                  <Typography
                    variant="caption"
                    color={card.changeType === 'increase' ? 'success.main' : 'error.main'}
                    sx={{ fontWeight: 600 }}
                  >
                    {card.change} from last month
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Charts Section */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {/* Attendance Chart */}
        <Grid item xs={12} lg={8}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h6" fontWeight="bold">
                  Attendance Trends
                </Typography>
                <Button variant="outlined" size="small">
                  View Details
                </Button>
              </Box>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={attendanceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="present"
                    stroke="#3b82f6"
                    strokeWidth={3}
                    name="Present"
                  />
                  <Line
                    type="monotone"
                    dataKey="absent"
                    stroke="#ef4444"
                    strokeWidth={3}
                    name="Absent"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>

        {/* Grade Distribution */}
        <Grid item xs={12} lg={4}>
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                Grade Distribution
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={gradeDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {gradeDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <Box sx={{ mt: 2 }}>
                {gradeDistribution.map((grade) => (
                  <Box
                    key={grade.name}
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      mb: 1,
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Box
                        sx={{
                          width: 12,
                          height: 12,
                          borderRadius: '50%',
                          bgcolor: grade.color,
                          mr: 1,
                        }}
                      />
                      <Typography variant="body2">{grade.name}</Typography>
                    </Box>
                    <Typography variant="body2" fontWeight="bold">
                      {grade.value}%
                    </Typography>
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Fee Collection Chart */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h6" fontWeight="bold">
                  Fee Collection Overview
                </Typography>
                <Button variant="outlined" size="small" startIcon={<Add />}>
                  Add Payment
                </Button>
              </Box>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={feeCollectionData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="collected" fill="#10b981" name="Collected" />
                  <Bar dataKey="pending" fill="#f59e0b" name="Pending" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Recent Activities */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                Recent Activities
              </Typography>
              <Box sx={{ maxHeight: 400, overflow: 'auto' }}>
                {recentActivities.map((activity) => (
                  <Box
                    key={activity.id}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      py: 2,
                      borderBottom: '1px solid',
                      borderColor: 'divider',
                      '&:last-child': { borderBottom: 'none' },
                    }}
                  >
                    <Avatar
                      sx={{
                        bgcolor: 'primary.main',
                        width: 40,
                        height: 40,
                        mr: 2,
                      }}
                    >
                      {activity.type.charAt(0)}
                    </Avatar>
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography variant="subtitle2" fontWeight="bold">
                        {activity.type}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {activity.description}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {activity.timestamp}
                      </Typography>
                    </Box>
                    <Chip
                      label={activity.status}
                      size="small"
                      color="success"
                      variant="outlined"
                    />
                  </Box>
                ))}
              </Box>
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
                    startIcon={<Add />}
                    sx={{ py: 2 }}
                  >
                    Add Student
                  </Button>
                </Grid>
                <Grid item xs={6}>
                  <Button
                    variant="outlined"
                    fullWidth
                    startIcon={<School />}
                    sx={{ py: 2 }}
                  >
                    Create Class
                  </Button>
                </Grid>
                <Grid item xs={6}>
                  <Button
                    variant="outlined"
                    fullWidth
                    startIcon={<Assessment />}
                    sx={{ py: 2 }}
                  >
                    Schedule Exam
                  </Button>
                </Grid>
                <Grid item xs={6}>
                  <Button
                    variant="outlined"
                    fullWidth
                    startIcon={<Payment />}
                    sx={{ py: 2 }}
                  >
                    Fee Structure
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

export default AdminDashboard; 