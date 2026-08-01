import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Chip,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from '@mui/material';
import {
  Groups,
  HowToReg,
  EventBusy,
  Payments,
  PendingActions,
} from '@mui/icons-material';
import { alpha } from '@mui/material/styles';
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { BRAND } from '../../config/brandColors';
import { formatINR } from '../../utils/format';

const PRIMARY = BRAND.blue;
const DARK = BRAND.navy;
const GOLD = BRAND.gold;
const GREEN = BRAND.green;
const RED = BRAND.red;

interface KpiCard {
  title: string;
  value: string;
  icon: React.ReactNode;
  color: string;
}

interface LeaveRequestRow {
  id: string;
  employee: string;
  type: string;
  from: string;
  to: string;
  status: 'Approved' | 'Pending' | 'Rejected';
}

const kpiCards: KpiCard[] = [
  { title: 'Total Employees', value: '142', icon: <Groups />, color: PRIMARY },
  { title: 'Present Today', value: '128', icon: <HowToReg />, color: GREEN },
  { title: 'On Leave', value: '9', icon: <EventBusy />, color: GOLD },
  { title: 'Payroll This Month', value: '₹1,86,400', icon: <Payments />, color: DARK },
  { title: 'Pending Leave Requests', value: '5', icon: <PendingActions />, color: RED },
];

const headcountByDept = [
  { name: 'Academics', value: 78, color: PRIMARY },
  { name: 'Administration', value: 22, color: DARK },
  { name: 'Support Staff', value: 26, color: GOLD },
  { name: 'Maintenance', value: 16, color: GREEN },
];

const monthlyPayroll = [
  { month: 'Jan', amount: 172000 },
  { month: 'Feb', amount: 175500 },
  { month: 'Mar', amount: 178200 },
  { month: 'Apr', amount: 181000 },
  { month: 'May', amount: 183600 },
  { month: 'Jun', amount: 186400 },
];

const attendanceTrend = [
  { month: 'Jan', attendance: 94 },
  { month: 'Feb', attendance: 92 },
  { month: 'Mar', attendance: 95 },
  { month: 'Apr', attendance: 91 },
  { month: 'May', attendance: 96 },
  { month: 'Jun', attendance: 90 },
];

const recentLeaveRequests: LeaveRequestRow[] = [
  { id: '1', employee: 'Priya Sharma', type: 'Casual Leave', from: '2026-07-20', to: '2026-07-22', status: 'Approved' },
  { id: '2', employee: 'Rahul Deshpande', type: 'Sick Leave', from: '2026-07-21', to: '2026-07-21', status: 'Pending' },
  { id: '3', employee: 'Priya Sharma', type: 'Earned Leave', from: '2026-07-18', to: '2026-07-25', status: 'Pending' },
  { id: '4', employee: 'Arjun Reddy', type: 'Casual Leave', from: '2026-07-15', to: '2026-07-16', status: 'Rejected' },
  { id: '5', employee: 'Meera Krishnan', type: 'Maternity Leave', from: '2026-07-01', to: '2026-08-30', status: 'Approved' },
];

const statusColor = (status: LeaveRequestRow['status']) => {
  switch (status) {
    case 'Approved':
      return 'success';
    case 'Pending':
      return 'warning';
    case 'Rejected':
      return 'error';
    default:
      return 'default';
  }
};

const HRDashboard: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const greetingName = user ? `${user.firstName} ${user.lastName}` : 'there';

  return (
    <Box sx={{ p: { xs: 2, sm: 3 } }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
          HR Dashboard
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Welcome back, {greetingName}! Here's an overview of your workforce today.
        </Typography>
      </Box>

      {/* KPI Cards */}
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2.5, mb: 4 }}>
        {kpiCards.map((card) => (
          <Box key={card.title} sx={{ flex: '1 1 200px', minWidth: 0 }}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Box
                  sx={{
                    width: 44,
                    height: 44,
                    borderRadius: 2.5,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    bgcolor: alpha(card.color, 0.12),
                    color: card.color,
                    mb: 2,
                  }}
                >
                  {card.icon}
                </Box>
                <Typography variant="h4" component="div" sx={{ mb: 0.25 }}>
                  {card.value}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {card.title}
                </Typography>
              </CardContent>
            </Card>
          </Box>
        ))}
      </Box>

      {/* Charts: headcount pie + monthly payroll bar */}
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, mb: 4 }}>
        <Box sx={{ flex: '1 1 320px', minWidth: 0 }}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                Headcount by Department
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={headcountByDept}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={4}
                    dataKey="value"
                    nameKey="name"
                  >
                    {headcountByDept.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Box>

        <Box sx={{ flex: '1 1 480px', minWidth: 0 }}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                Monthly Payroll
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={monthlyPayroll}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis tickFormatter={(v: number) => `₹${(v / 1000).toFixed(0)}k`} />
                  <Tooltip formatter={(v: number) => formatINR(v)} />
                  <Bar dataKey="amount" name="Payroll" fill={PRIMARY} radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Box>
      </Box>

      {/* Staff attendance trend (area) */}
      <Box sx={{ mb: 4 }}>
        <Card>
          <CardContent>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Staff Attendance Trend
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={attendanceTrend}>
                <defs>
                  <linearGradient id="hrAttendanceFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={GREEN} stopOpacity={0.4} />
                    <stop offset="95%" stopColor={GREEN} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis domain={[80, 100]} tickFormatter={(v: number) => `${v}%`} />
                <Tooltip formatter={(v: number) => `${v}%`} />
                <Area
                  type="monotone"
                  dataKey="attendance"
                  name="Attendance"
                  stroke={GREEN}
                  strokeWidth={3}
                  fill="url(#hrAttendanceFill)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </Box>

      {/* Recent Leave Requests */}
      <Box>
        <Card>
          <CardContent>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6" fontWeight="bold">
                Recent Leave Requests
              </Typography>
              <Button variant="outlined" size="small" onClick={() => navigate('/hr/employees')}>
                View All
              </Button>
            </Box>
            {recentLeaveRequests.length === 0 ? (
              <Box sx={{ textAlign: 'center', py: 4, color: 'text.secondary' }}>
                <Typography variant="body2">No recent leave requests.</Typography>
              </Box>
            ) : (
              <TableContainer component={Paper} variant="outlined">
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Employee</TableCell>
                      <TableCell>Type</TableCell>
                      <TableCell>From</TableCell>
                      <TableCell>To</TableCell>
                      <TableCell>Status</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {recentLeaveRequests.map((row) => (
                      <TableRow key={row.id} hover>
                        <TableCell>
                          <Typography variant="subtitle2" fontWeight={600}>
                            {row.employee}
                          </Typography>
                        </TableCell>
                        <TableCell>{row.type}</TableCell>
                        <TableCell>{new Date(row.from).toLocaleDateString()}</TableCell>
                        <TableCell>{new Date(row.to).toLocaleDateString()}</TableCell>
                        <TableCell>
                          <Chip label={row.status} color={statusColor(row.status)} size="small" />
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
    </Box>
  );
};

export default HRDashboard;
