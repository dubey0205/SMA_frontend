import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';
import {
  AccountBalanceWallet,
  HourglassEmpty,
  WarningAmber,
  CalendarMonth,
} from '@mui/icons-material';
import { alpha } from '@mui/material/styles';
import {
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
  AreaChart,
  Area,
  Legend,
} from 'recharts';
import { useAuth } from '../../contexts/AuthContext';
import { BRAND } from '../../config/brandColors';
import { formatDate, formatINR } from '../../utils/format';

// ----- Palette -----
const COLORS = {
  primary: BRAND.blue,
  navy: BRAND.navy,
  gold: BRAND.gold,
  green: BRAND.green,
  red: BRAND.red,
};

interface KpiCard {
  title: string;
  value: string;
  icon: React.ReactNode;
  color: string;
}

interface MonthlyPoint {
  month: string;
  collected: number;
  pending: number;
}

interface FeeTypeSlice {
  name: string;
  value: number;
  color: string;
}

interface RecentPayment {
  id: string;
  student: string;
  className: string;
  amount: number;
  method: string;
  date: string;
  status: 'paid' | 'pending' | 'overdue';
}

// Figures reconcile with the school-wide annual total in demoSchool.ts
// (SCHOOL_STATS.feesCollected = ₹22,50,000) so the Accountant and Admin
// dashboards don't show contradicting collection totals.
const kpiCards: KpiCard[] = [
  { title: 'Total Collected (YTD)', value: '₹22,50,000', icon: <AccountBalanceWallet />, color: COLORS.green },
  { title: 'Pending', value: '₹3,20,000', icon: <HourglassEmpty />, color: COLORS.gold },
  { title: 'Overdue', value: '₹1,20,000', icon: <WarningAmber />, color: COLORS.red },
  { title: 'Collected This Month', value: '₹3,98,000', icon: <CalendarMonth />, color: COLORS.primary },
];

const monthlyCollection: MonthlyPoint[] = [
  { month: 'Feb', collected: 360000, pending: 55000 },
  { month: 'Mar', collected: 385000, pending: 70000 },
  { month: 'Apr', collected: 355000, pending: 50000 },
  { month: 'May', collected: 372000, pending: 58000 },
  { month: 'Jun', collected: 388000, pending: 52000 },
  { month: 'Jul', collected: 398000, pending: 45000 },
];

const feeTypeDistribution: FeeTypeSlice[] = [
  { name: 'Tuition', value: 1500000, color: COLORS.primary },
  { name: 'Transport', value: 360000, color: COLORS.navy },
  { name: 'Library', value: 150000, color: COLORS.gold },
  { name: 'Lab', value: 180000, color: COLORS.green },
  { name: 'Misc', value: 60000, color: COLORS.red },
];

const recentPayments: RecentPayment[] = [
  { id: '1', student: 'Vivaan Reddy', className: 'Grade 10 - A', amount: 18000, method: 'Card', date: '2026-07-29', status: 'paid' },
  { id: '2', student: 'Diya Menon', className: 'Grade 9 - B', amount: 14500, method: 'Bank Transfer', date: '2026-07-28', status: 'paid' },
  { id: '3', student: 'Kabir Nair', className: 'Grade 11 - A', amount: 21000, method: 'Cash', date: '2026-07-27', status: 'pending' },
  { id: '4', student: 'Ishaan Gupta', className: 'Grade 8 - C', amount: 11500, method: 'Card', date: '2026-07-24', status: 'overdue' },
  { id: '5', student: 'Ananya Iyer', className: 'Grade 12 - A', amount: 24000, method: 'UPI', date: '2026-07-23', status: 'paid' },
  { id: '6', student: 'Saanvi Patel', className: 'Grade 7 - B', amount: 13500, method: 'Bank Transfer', date: '2026-07-22', status: 'pending' },
];

const statusColor = (status: RecentPayment['status']): 'success' | 'warning' | 'error' => {
  switch (status) {
    case 'paid':
      return 'success';
    case 'pending':
      return 'warning';
    case 'overdue':
      return 'error';
    default:
      return 'warning';
  }
};

const AccountantDashboard: React.FC = () => {
  const { user } = useAuth();
  const greetingName = user ? `${user.firstName} ${user.lastName}` : 'there';

  return (
    <Box sx={{ p: { xs: 2, sm: 3 } }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
          Accountant Dashboard
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Welcome back, {greetingName}! Here's a snapshot of fees, payments and collections today.
        </Typography>
      </Box>

      {/* KPI Cards */}
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2.5, mb: 4 }}>
        {kpiCards.map((card) => (
          <Box key={card.title} sx={{ flex: '1 1 220px', minWidth: 0 }}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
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
                    }}
                  >
                    {card.icon}
                  </Box>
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

      {/* Charts Row: Monthly Collection + Fee-type Distribution */}
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, mb: 4 }}>
        <Box sx={{ flex: '1 1 600px', minWidth: 0 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                Monthly Collection (Feb - Jul)
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={monthlyCollection}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip formatter={(v: number) => formatINR(v)} />
                  <Legend />
                  <Bar dataKey="collected" fill={COLORS.green} name="Collected" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Box>

        <Box sx={{ flex: '1 1 300px', minWidth: 0 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                Fee Type Distribution
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={feeTypeDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {feeTypeDistribution.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(v: number) => formatINR(v)} />
                </PieChart>
              </ResponsiveContainer>
              <Box sx={{ mt: 2 }}>
                {feeTypeDistribution.map((slice) => (
                  <Box
                    key={slice.name}
                    sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: slice.color, mr: 1 }} />
                      <Typography variant="body2">{slice.name}</Typography>
                    </Box>
                    <Typography variant="body2" fontWeight="bold">
                      {formatINR(slice.value)}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Box>
      </Box>

      {/* Collected vs Pending Area Chart */}
      <Box sx={{ mb: 4 }}>
        <Card>
          <CardContent>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Collected vs Pending
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={monthlyCollection}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(v: number) => formatINR(v)} />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="collected"
                  stroke={COLORS.primary}
                  fill={alpha(COLORS.primary, 0.25)}
                  name="Collected"
                />
                <Area
                  type="monotone"
                  dataKey="pending"
                  stroke={COLORS.gold}
                  fill={alpha(COLORS.gold, 0.25)}
                  name="Pending"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </Box>

      {/* Recent Payments Table */}
      <Box>
        <Card>
          <CardContent>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Recent Payments
            </Typography>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Student</TableCell>
                    <TableCell>Class</TableCell>
                    <TableCell align="right">Amount</TableCell>
                    <TableCell>Method</TableCell>
                    <TableCell>Date</TableCell>
                    <TableCell>Status</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {recentPayments.map((payment) => (
                    <TableRow key={payment.id} hover>
                      <TableCell>
                        <Typography variant="subtitle2" fontWeight={600}>
                          {payment.student}
                        </Typography>
                      </TableCell>
                      <TableCell>{payment.className}</TableCell>
                      <TableCell align="right">{formatINR(payment.amount)}</TableCell>
                      <TableCell>{payment.method}</TableCell>
                      <TableCell>{formatDate(payment.date)}</TableCell>
                      <TableCell>
                        <Chip label={payment.status} color={statusColor(payment.status)} size="small" />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
};

export default AccountantDashboard;
