import React, { useMemo, useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
import type { SelectChangeEvent } from '@mui/material';
import {
  TrendingUp,
  Assessment,
  School,
  People,
  Payment,
} from '@mui/icons-material';
import { alpha } from '@mui/material/styles';
import {
  AreaChart,
  Area,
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
import { BRAND } from '../../config/brandColors';
import { formatINR } from '../../utils/format';

// Coherent brand palette
const COLORS = {
  primary: BRAND.blue,
  navy: BRAND.navy,
  gold: BRAND.gold,
  green: BRAND.green,
  grey: BRAND.grey,
  blueLight: '#3B82F6',
};

type RangeKey = 'last6' | 'thisYear';

const RANGE_LABELS: Record<RangeKey, string> = {
  last6: 'Last 6 months',
  thisYear: 'This year',
};

// Top KPI cards — coherent with the rest of the app
const statsCards = [
  {
    title: 'Attendance Rate',
    value: '94.2%',
    change: '+2.1% from last month',
    icon: <Assessment />,
    color: COLORS.primary,
  },
  {
    title: 'Total Students',
    value: '1,234',
    change: '+12% from last term',
    icon: <People />,
    color: COLORS.navy,
  },
  {
    title: 'Active Teachers',
    value: '89',
    change: '+5% from last term',
    icon: <School />,
    color: COLORS.blueLight,
  },
  {
    title: 'Fee Collection',
    value: '₹2.75 L',
    change: '+8.5% from last month',
    icon: <Payment />,
    color: COLORS.gold,
  },
];

// Monthly attendance trend (present %)
const attendanceTrend = [
  { month: 'Jan', present: 92.5 },
  { month: 'Feb', present: 93.1 },
  { month: 'Mar', present: 91.8 },
  { month: 'Apr', present: 93.6 },
  { month: 'May', present: 92.1 },
  { month: 'Jun', present: 94.2 },
];

// Fee collection by month (INR)
const feeCollection = [
  { month: 'Jan', collected: 42000 },
  { month: 'Feb', collected: 47500 },
  { month: 'Mar', collected: 44000 },
  { month: 'Apr', collected: 48500 },
  { month: 'May', collected: 45500 },
  { month: 'Jun', collected: 47500 },
];

// Grade distribution (counts of students by grade band)
const gradeDistribution = [
  { name: 'A+', value: 308, color: COLORS.green },
  { name: 'A', value: 432, color: COLORS.primary },
  { name: 'B+', value: 247, color: COLORS.blueLight },
  { name: 'B', value: 185, color: COLORS.gold },
  { name: 'C', value: 62, color: COLORS.grey },
];

// Enrollment by grade (6–12)
const enrollmentByGrade = [
  { grade: 'Grade 6', students: 168 },
  { grade: 'Grade 7', students: 176 },
  { grade: 'Grade 8', students: 182 },
  { grade: 'Grade 9', students: 190 },
  { grade: 'Grade 10', students: 178 },
  { grade: 'Grade 11', students: 172 },
  { grade: 'Grade 12', students: 168 },
];

const formatCurrency = (value: number) => `₹${(value / 1000).toFixed(0)}K`;

const Analytics: React.FC = () => {
  const [range, setRange] = useState<RangeKey>('last6');

  const handleRangeChange = (event: SelectChangeEvent) => {
    setRange(event.target.value as RangeKey);
  };

  const totalGraded = useMemo(
    () => gradeDistribution.reduce((sum, g) => sum + g.value, 0),
    []
  );

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box
        sx={{
          mb: 4,
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          alignItems: { xs: 'flex-start', sm: 'center' },
          justifyContent: 'space-between',
          gap: 2,
        }}
      >
        <Box>
          <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
            Analytics
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Insights for {RANGE_LABELS[range]} across attendance, finance and academics.
          </Typography>
        </Box>
        <FormControl size="small" sx={{ minWidth: 180 }}>
          <InputLabel id="analytics-range-label">Time range</InputLabel>
          <Select
            labelId="analytics-range-label"
            label="Time range"
            value={range}
            onChange={handleRangeChange}
          >
            <MenuItem value="last6">Last 6 months</MenuItem>
            <MenuItem value="thisYear">This year</MenuItem>
          </Select>
        </FormControl>
      </Box>

      {/* KPI cards */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, 1fr)',
            md: 'repeat(4, 1fr)',
          },
          gap: 2.5,
          mb: 3,
        }}
      >
        {statsCards.map((card) => (
          <Card key={card.title} sx={{ height: '100%' }}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    borderRadius: 2.5,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    bgcolor: alpha(card.color, 0.12),
                    color: card.color,
                    mr: 2,
                  }}
                >
                  {card.icon}
                </Box>
                <Box>
                  <Typography variant="h4" fontWeight="bold">
                    {card.value}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {card.title}
                  </Typography>
                </Box>
              </Box>
              <Typography
                variant="body2"
                color="success.main"
                sx={{ display: 'flex', alignItems: 'center' }}
              >
                <TrendingUp sx={{ mr: 1, fontSize: 16 }} />
                {card.change}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Box>

      {/* Charts row 1: attendance trend + grade distribution */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '1.6fr 1fr' },
          gap: 3,
          mb: 3,
        }}
      >
        <Card>
          <CardContent>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Attendance Trend
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Monthly present rate (%)
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={attendanceTrend} margin={{ top: 8, right: 16, left: -8, bottom: 0 }}>
                <defs>
                  <linearGradient id="attGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={COLORS.primary} stopOpacity={0.35} />
                    <stop offset="95%" stopColor={COLORS.primary} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis domain={[80, 100]} tick={{ fontSize: 12 }} unit="%" />
                <Tooltip formatter={(v: number) => [`${v}%`, 'Present']} />
                <Area
                  type="monotone"
                  dataKey="present"
                  stroke={COLORS.primary}
                  strokeWidth={3}
                  fill="url(#attGradient)"
                  name="Present"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Grade Distribution
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              {totalGraded.toLocaleString()} graded students
            </Typography>
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie
                  data={gradeDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={95}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {gradeDistribution.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(v: number, n) => [`${v} students`, n]} />
              </PieChart>
            </ResponsiveContainer>
            <Box sx={{ mt: 1 }}>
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
                    {grade.value}
                  </Typography>
                </Box>
              ))}
            </Box>
          </CardContent>
        </Card>
      </Box>

      {/* Charts row 2: fee collection + enrollment */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
          gap: 3,
        }}
      >
        <Card>
          <CardContent>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Fee Collection by Month
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Collected revenue (INR)
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={feeCollection} margin={{ top: 8, right: 16, left: -8, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                <YAxis tickFormatter={formatCurrency} tick={{ fontSize: 12 }} />
                <Tooltip formatter={(v: number) => [formatINR(v), 'Collected']} />
                <Bar dataKey="collected" fill={COLORS.gold} name="Collected" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardContent>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Enrollment by Grade
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Students per grade level
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={enrollmentByGrade} margin={{ top: 8, right: 16, left: -8, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" vertical={false} />
                <XAxis dataKey="grade" tick={{ fontSize: 11 }} interval={0} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip formatter={(v: number) => [`${v} students`, 'Enrolled']} />
                <Bar dataKey="students" fill={COLORS.primary} name="Students" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
};

export default Analytics;
