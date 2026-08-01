import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Avatar,
  Chip,
  Divider,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  LinearProgress,
} from '@mui/material';
import {
  People,
  School,
  EventAvailable,
  WorkspacePremium,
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
  Legend,
} from 'recharts';
import { useAuth } from '../../contexts/AuthContext';
import { BRAND } from '../../config/brandColors';
import { SCHOOL_STATS } from '../../config/demoSchool';
import PrincipalAttention from './PrincipalAttention';

// ----- Palette -----
const PALETTE = {
  primary: BRAND.blue,
  navy: BRAND.navy,
  gold: BRAND.gold,
  green: BRAND.green,
  grey: BRAND.grey,
};

// ----- Synchronous mock data (no backend) -----
// NOTE: this section is illustrative sample data, shown clearly under a
// "School at a glance" heading so it never competes with the live attention
// surface above it. No fabricated growth deltas — just the current picture.
const kpiCards = [
  {
    title: 'Total Students',
    value: SCHOOL_STATS.students.toLocaleString(),
    icon: <People />,
    color: PALETTE.primary,
  },
  {
    title: 'Total Teachers',
    value: SCHOOL_STATS.teachers.toLocaleString(),
    icon: <School />,
    color: PALETTE.navy,
  },
  {
    title: 'Avg Attendance',
    value: `${SCHOOL_STATS.attendanceRate}%`,
    icon: <EventAvailable />,
    color: PALETTE.green,
  },
  {
    title: 'Pass Rate',
    value: '96.4%',
    icon: <WorkspacePremium />,
    color: PALETTE.gold,
  },
];

const academicTrend = [
  { term: 'Term 1', average: 78, attendance: 91 },
  { term: 'Term 2', average: 81, attendance: 92 },
  { term: 'Term 3', average: 80, attendance: 93 },
  { term: 'Term 4', average: 84, attendance: 94 },
  { term: 'Mid-Year', average: 86, attendance: 94 },
  { term: 'Final', average: 89, attendance: 95 },
];

// One canonical roll-up drives BOTH the enrollment bar chart and the
// "Students by grade" list, so the two can never disagree. Sums to
// SCHOOL_STATS.students (1,248), reconciling with the headline KPI.
const gradeRollup = [
  { grade: 'Grade 6', students: 210, attendance: 95 },
  { grade: 'Grade 7', students: 200, attendance: 94 },
  { grade: 'Grade 8', students: 192, attendance: 93 },
  { grade: 'Grade 9', students: 186, attendance: 94 },
  { grade: 'Grade 10', students: 180, attendance: 95 },
  { grade: 'Grade 11', students: 152, attendance: 92 },
  { grade: 'Grade 12', students: 128, attendance: 96 },
];

// Result grades (A+…C). Distinct colours — no two adjacent blues. Sums to 1,248.
const resultDistribution = [
  { name: 'A+', value: 312, color: PALETTE.green },
  { name: 'A', value: 445, color: PALETTE.primary },
  { name: 'B+', value: 248, color: PALETTE.navy },
  { name: 'B', value: 180, color: PALETTE.gold },
  { name: 'C', value: 63, color: PALETTE.grey },
];

interface StaffRow {
  id: string;
  teacher: string;
  department: string;
  classes: number;
  attendance: number;
  status: 'Active' | 'On Leave';
}

const staffOverview: StaffRow[] = [
  { id: 's1', teacher: 'Priya Sharma', department: 'Mathematics', classes: 5, attendance: 98, status: 'Active' },
  { id: 's2', teacher: 'Rahul Deshpande', department: 'Science', classes: 4, attendance: 96, status: 'Active' },
  { id: 's3', teacher: 'Meera Krishnan', department: 'English', classes: 6, attendance: 92, status: 'Active' },
  { id: 's4', teacher: 'Arjun Reddy', department: 'History', classes: 3, attendance: 88, status: 'On Leave' },
  { id: 's5', teacher: 'Sneha Kulkarni', department: 'Computer Science', classes: 5, attendance: 99, status: 'Active' },
  { id: 's6', teacher: 'Imran Sheikh', department: 'Physical Education', classes: 4, attendance: 90, status: 'Active' },
];

interface TopPerformer {
  id: string;
  name: string;
  grade: string;
  average: number;
}

const topPerformers: TopPerformer[] = [
  { id: 'p1', name: 'Aarav Patel', grade: 'Grade 12', average: 98.4 },
  { id: 'p2', name: 'Ananya Iyer', grade: 'Grade 11', average: 97.8 },
  { id: 'p3', name: 'Vivaan Sharma', grade: 'Grade 10', average: 97.1 },
  { id: 'p4', name: 'Diya Menon', grade: 'Grade 12', average: 96.5 },
  { id: 'p5', name: 'Kabir Nair', grade: 'Grade 9', average: 96.0 },
];

const greetingFor = (name: string) => {
  const hour = new Date().getHours();
  const partOfDay = hour < 12 ? 'morning' : hour < 17 ? 'afternoon' : 'evening';
  return `Good ${partOfDay}, ${name}`;
};

const PrincipalDashboard: React.FC = () => {
  const { user } = useAuth();
  const firstName = user?.firstName || 'Principal';

  return (
    <Box sx={{ p: { xs: 2, sm: 3 } }}>
      {/* Decision-first header — lead with the day, not a module title. */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          {greetingFor(firstName)}
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Here’s what needs you today — then your school at a glance.
        </Typography>
      </Box>

      {/* THE HERO: operational attention — live from the admission workflow engine. */}
      <PrincipalAttention />

      {/* Everything below is illustrative sample data, clearly framed as such. */}
      <Divider sx={{ mb: 3 }} />
      <Box sx={{ mb: 2.5 }}>
        <Typography variant="h5" component="h2">School at a glance</Typography>
        <Typography variant="body2" color="text.secondary">
          Illustrative figures for this prototype.
        </Typography>
      </Box>

      {/* KPI Cards */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' },
          gap: 2.5,
          mb: 3,
        }}
      >
        {kpiCards.map((card) => (
          <Card key={card.title} sx={{ height: '100%' }}>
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
        ))}
      </Box>

      {/* Charts: Academic trend + Grade distribution */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', lg: '2fr 1fr' },
          gap: 3,
          mb: 3,
        }}
      >
        {/* Academic performance trend */}
        <Card>
          <CardContent>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Academic Performance Trend
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Average score and attendance across academic terms
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={academicTrend}>
                <defs>
                  <linearGradient id="avgGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={PALETTE.primary} stopOpacity={0.35} />
                    <stop offset="95%" stopColor={PALETTE.primary} stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="attGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={PALETTE.green} stopOpacity={0.3} />
                    <stop offset="95%" stopColor={PALETTE.green} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="term" />
                <YAxis domain={[60, 100]} />
                <Tooltip />
                <Legend />
                <Area
                  type="monotone"
                  dataKey="average"
                  stroke={PALETTE.primary}
                  strokeWidth={3}
                  fill="url(#avgGradient)"
                  name="Avg Score"
                />
                <Area
                  type="monotone"
                  dataKey="attendance"
                  stroke={PALETTE.green}
                  strokeWidth={3}
                  fill="url(#attGradient)"
                  name="Attendance %"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Results distribution donut */}
        <Card>
          <CardContent>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Results Distribution
            </Typography>
            <ResponsiveContainer width="100%" height={260}>
              <PieChart>
                <Pie
                  data={resultDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {resultDistribution.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <Box sx={{ mt: 2 }}>
              {resultDistribution.map((grade) => (
                <Box
                  key={grade.name}
                  sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    <Box
                      sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: grade.color, mr: 1 }}
                    />
                    <Typography variant="body2">{grade.name} grade</Typography>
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

      {/* Enrollment by grade */}
      <Box sx={{ mb: 4 }}>
        <Card>
          <CardContent>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Enrollment by Grade
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={gradeRollup}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="grade" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="students" fill={PALETTE.primary} name="Students" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </Box>

      {/* Staff overview + Student overview */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', lg: '2fr 1fr' },
          gap: 3,
        }}
      >
        {/* Staff overview table (read-only) */}
        <Card>
          <CardContent>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h6" fontWeight="bold">
                Staff Overview
              </Typography>
              <Chip label={`${staffOverview.length} Teachers`} size="small" variant="outlined" />
            </Box>
            <Divider sx={{ mb: 1 }} />
            <TableContainer>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Teacher</TableCell>
                    <TableCell>Department</TableCell>
                    <TableCell align="center">Classes</TableCell>
                    <TableCell align="center">Attendance %</TableCell>
                    <TableCell align="center">Status</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {staffOverview.map((row) => (
                    <TableRow key={row.id} hover>
                      <TableCell>
                        <Stack direction="row" spacing={1.5} alignItems="center">
                          <Avatar sx={{ width: 32, height: 32, bgcolor: alpha(PALETTE.navy, 0.12), color: PALETTE.navy, fontSize: 14 }}>
                            {row.teacher.charAt(0)}
                          </Avatar>
                          <Typography variant="body2" fontWeight={600}>
                            {row.teacher}
                          </Typography>
                        </Stack>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" color="text.secondary">
                          {row.department}
                        </Typography>
                      </TableCell>
                      <TableCell align="center">{row.classes}</TableCell>
                      <TableCell align="center">
                        <Typography variant="body2" fontWeight={600}>
                          {row.attendance}%
                        </Typography>
                      </TableCell>
                      <TableCell align="center">
                        <Chip
                          label={row.status}
                          size="small"
                          color={row.status === 'Active' ? 'success' : 'warning'}
                          variant="outlined"
                        />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>

        {/* Student overview */}
        <Stack spacing={3}>
          {/* Top performers */}
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                Top Performers
              </Typography>
              <Stack spacing={1.5} sx={{ mt: 1 }}>
                {topPerformers.map((student, index) => (
                  <Box
                    key={student.id}
                    sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}
                  >
                    <Avatar
                      sx={{
                        width: 30,
                        height: 30,
                        fontSize: 13,
                        fontWeight: 700,
                        bgcolor: alpha(index === 0 ? PALETTE.gold : PALETTE.primary, 0.15),
                        color: index === 0 ? PALETTE.gold : PALETTE.primary,
                      }}
                    >
                      {index + 1}
                    </Avatar>
                    <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                      <Typography variant="body2" fontWeight={600} noWrap>
                        {student.name}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {student.grade}
                      </Typography>
                    </Box>
                    <Typography variant="body2" fontWeight={700} sx={{ color: PALETTE.green }}>
                      {student.average}%
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </CardContent>
          </Card>

          {/* Students by grade */}
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                Students by Grade
              </Typography>
              <Stack spacing={1.5} sx={{ mt: 1 }}>
                {gradeRollup.map((row) => (
                  <Box key={row.grade}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                      <Typography variant="body2">{row.grade}</Typography>
                      <Typography variant="body2" fontWeight={600}>
                        {row.students}
                      </Typography>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={Math.min(100, (row.students / 220) * 100)}
                      sx={{
                        height: 6,
                        borderRadius: 3,
                        bgcolor: alpha(PALETTE.grey, 0.15),
                        '& .MuiLinearProgress-bar': { bgcolor: PALETTE.primary, borderRadius: 3 },
                      }}
                    />
                  </Box>
                ))}
              </Stack>
            </CardContent>
          </Card>
        </Stack>
      </Box>
    </Box>
  );
};

export default PrincipalDashboard;
