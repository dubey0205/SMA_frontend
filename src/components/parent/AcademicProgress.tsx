import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Avatar,
  Chip,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  LinearProgress,
} from '@mui/material';
import { alpha } from '@mui/material/styles';
import {
  Grade,
  EmojiEvents,
  EventAvailable,
  AssignmentTurnedIn,
  TrendingUp,
  TrendingDown,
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
  Legend,
} from 'recharts';
import { BRAND } from '../../config/brandColors';

// Brand palette
const BLUE = BRAND.blue;
const NAVY = BRAND.navy;
const GOLD = BRAND.gold;
const GREEN = BRAND.green;
const RED = BRAND.red;

type Trend = 'up' | 'down';

interface SubjectPerformance {
  subject: string;
  teacher: string;
  grade: string;
  percentage: number;
  trend: Trend;
}

interface ExamResult {
  id: string;
  exam: string;
  subject: string;
  date: string;
  grade: string;
  percentage: number;
}

interface ChildProgress {
  id: string;
  name: string;
  avatar: string;
  grade: string;
  section: string;
  gpa: number;
  overallPercentage: number;
  classRank: number;
  classSize: number;
  attendance: number;
  assignmentsCompleted: number;
  assignmentsTotal: number;
  termTrend: { term: string; percentage: number; gpa: number }[];
  subjects: SubjectPerformance[];
  recentExams: ExamResult[];
}

const CHILDREN: ChildProgress[] = [
  {
    id: '1',
    name: 'Aanya Sharma',
    avatar: 'AS',
    grade: 'Class 8',
    section: 'A',
    gpa: 3.8,
    overallPercentage: 89,
    classRank: 4,
    classSize: 38,
    attendance: 94,
    assignmentsCompleted: 46,
    assignmentsTotal: 50,
    termTrend: [
      { term: 'Term 1', percentage: 82, gpa: 3.5 },
      { term: 'Term 2', percentage: 85, gpa: 3.6 },
      { term: 'Term 3', percentage: 84, gpa: 3.5 },
      { term: 'Term 4', percentage: 87, gpa: 3.7 },
      { term: 'Term 5', percentage: 86, gpa: 3.7 },
      { term: 'Term 6', percentage: 89, gpa: 3.8 },
    ],
    subjects: [
      { subject: 'Mathematics', teacher: 'Priya Sharma', grade: 'A+', percentage: 95, trend: 'up' },
      { subject: 'Science', teacher: 'Rahul Deshpande', grade: 'A', percentage: 90, trend: 'up' },
      { subject: 'English', teacher: 'Meera Krishnan', grade: 'A-', percentage: 87, trend: 'down' },
      { subject: 'Computer Science', teacher: 'Sneha Kulkarni', grade: 'A', percentage: 91, trend: 'up' },
      { subject: 'Social Studies', teacher: 'Kavita Nair', grade: 'B+', percentage: 84, trend: 'down' },
      { subject: 'Hindi', teacher: 'Anil Mehta', grade: 'A-', percentage: 86, trend: 'up' },
    ],
    recentExams: [
      { id: 'e1', exam: 'Algebra Unit Test', subject: 'Mathematics', date: '2026-07-24', grade: 'A+', percentage: 96 },
      { id: 'e2', exam: 'Force & Motion Test', subject: 'Science', date: '2026-07-20', grade: 'A', percentage: 90 },
      { id: 'e3', exam: 'Essay Assessment', subject: 'English', date: '2026-07-15', grade: 'A-', percentage: 85 },
      { id: 'e4', exam: 'Spreadsheets Quiz', subject: 'Computer Science', date: '2026-07-10', grade: 'A', percentage: 91 },
    ],
  },
  {
    id: '2',
    name: 'Arjun Sharma',
    avatar: 'AS',
    grade: 'Class 5',
    section: 'B',
    gpa: 3.4,
    overallPercentage: 82,
    classRank: 9,
    classSize: 35,
    attendance: 91,
    assignmentsCompleted: 38,
    assignmentsTotal: 45,
    termTrend: [
      { term: 'Term 1', percentage: 76, gpa: 3.1 },
      { term: 'Term 2', percentage: 79, gpa: 3.3 },
      { term: 'Term 3', percentage: 78, gpa: 3.2 },
      { term: 'Term 4', percentage: 80, gpa: 3.3 },
      { term: 'Term 5', percentage: 79, gpa: 3.3 },
      { term: 'Term 6', percentage: 82, gpa: 3.4 },
    ],
    subjects: [
      { subject: 'Mathematics', teacher: 'Priya Sharma', grade: 'B+', percentage: 82, trend: 'up' },
      { subject: 'Science', teacher: 'Rahul Deshpande', grade: 'B+', percentage: 83, trend: 'up' },
      { subject: 'English', teacher: 'Meera Krishnan', grade: 'A-', percentage: 86, trend: 'up' },
      { subject: 'Computer Science', teacher: 'Sneha Kulkarni', grade: 'B', percentage: 79, trend: 'down' },
      { subject: 'Social Studies', teacher: 'Kavita Nair', grade: 'B', percentage: 78, trend: 'down' },
      { subject: 'Hindi', teacher: 'Anil Mehta', grade: 'A-', percentage: 85, trend: 'up' },
    ],
    recentExams: [
      { id: 'e1', exam: 'Multiplication Test', subject: 'Mathematics', date: '2026-07-23', grade: 'B+', percentage: 82 },
      { id: 'e2', exam: 'Plants & Animals Quiz', subject: 'Science', date: '2026-07-19', grade: 'B+', percentage: 84 },
      { id: 'e3', exam: 'Reading Comprehension', subject: 'English', date: '2026-07-14', grade: 'A-', percentage: 87 },
      { id: 'e4', exam: 'Computer Basics Test', subject: 'Computer Science', date: '2026-07-09', grade: 'B', percentage: 78 },
    ],
  },
];

const gradeColor = (percentage: number) => {
  if (percentage >= 90) return GREEN;
  if (percentage >= 80) return BLUE;
  if (percentage >= 70) return GOLD;
  return RED;
};

const AcademicProgress: React.FC = () => {
  const [selectedChildId, setSelectedChildId] = useState(CHILDREN[0].id);
  const child = CHILDREN.find((c) => c.id === selectedChildId) ?? CHILDREN[0];

  const kpis = [
    {
      title: 'Overall GPA',
      value: child.gpa.toFixed(1),
      caption: `${child.overallPercentage}% average`,
      icon: <Grade />,
      color: BLUE,
    },
    {
      title: 'Class Rank',
      value: `#${child.classRank}`,
      caption: `of ${child.classSize} students`,
      icon: <EmojiEvents />,
      color: GOLD,
    },
    {
      title: 'Attendance',
      value: `${child.attendance}%`,
      caption: 'this academic year',
      icon: <EventAvailable />,
      color: GREEN,
    },
    {
      title: 'Assignments',
      value: `${child.assignmentsCompleted}/${child.assignmentsTotal}`,
      caption: `${Math.round((child.assignmentsCompleted / child.assignmentsTotal) * 100)}% completed`,
      icon: <AssignmentTurnedIn />,
      color: NAVY,
    },
  ];

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box
        sx={{
          mb: 4,
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          justifyContent: 'space-between',
          alignItems: { xs: 'flex-start', sm: 'center' },
          gap: 2,
        }}
      >
        <Box>
          <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
            Academic Progress
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Track {child.name.split(' ')[0]}'s grades, rankings, and performance trends over time.
          </Typography>
        </Box>
        <FormControl sx={{ minWidth: 260 }}>
          <InputLabel>Select Child</InputLabel>
          <Select
            value={selectedChildId}
            label="Select Child"
            onChange={(e) => setSelectedChildId(e.target.value)}
          >
            {CHILDREN.map((c) => (
              <MenuItem key={c.id} value={c.id}>
                {c.name} - {c.grade}{c.section}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      {/* KPI Cards */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr', md: 'repeat(4, 1fr)' },
          gap: 2.5,
          mb: 3,
        }}
      >
        {kpis.map((kpi) => (
          <Card key={kpi.title}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    borderRadius: 2.5,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    bgcolor: alpha(kpi.color, 0.12),
                    color: kpi.color,
                  }}
                >
                  {kpi.icon}
                </Box>
                <Box sx={{ minWidth: 0 }}>
                  <Typography variant="h4" component="div" fontWeight="bold">
                    {kpi.value}
                  </Typography>
                  <Typography variant="body2" fontWeight={600}>
                    {kpi.title}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {kpi.caption}
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        ))}
      </Box>

      {/* Charts */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
          gap: 3,
          mb: 3,
        }}
      >
        {/* Grade trend line chart */}
        <Card>
          <CardContent>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Grade Trend Across Terms
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={child.termTrend} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#eef1f5" />
                <XAxis dataKey="term" fontSize={12} />
                <YAxis domain={[60, 100]} fontSize={12} />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="percentage"
                  stroke={BLUE}
                  strokeWidth={3}
                  name="Percentage"
                  dot={{ r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Subject-wise bar chart */}
        <Card>
          <CardContent>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Subject-wise Scores
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={child.subjects} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#eef1f5" />
                <XAxis
                  dataKey="subject"
                  fontSize={11}
                  interval={0}
                  tickFormatter={(v: string) => v.slice(0, 4)}
                />
                <YAxis domain={[0, 100]} fontSize={12} />
                <Tooltip />
                <Bar dataKey="percentage" name="Score %" fill={NAVY} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </Box>

      {/* Subject performance table */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h6" fontWeight="bold" gutterBottom>
            Subject Performance
          </Typography>
          <TableContainer component={Paper} variant="outlined">
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Subject</TableCell>
                  <TableCell>Teacher</TableCell>
                  <TableCell align="center">Latest Grade</TableCell>
                  <TableCell>Percentage</TableCell>
                  <TableCell align="center">Trend</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {child.subjects.map((s) => (
                  <TableRow key={s.subject} hover>
                    <TableCell>
                      <Typography variant="body2" fontWeight="bold">
                        {s.subject}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" color="text.secondary">
                        {s.teacher}
                      </Typography>
                    </TableCell>
                    <TableCell align="center">
                      <Chip
                        label={s.grade}
                        size="small"
                        sx={{ bgcolor: gradeColor(s.percentage), color: '#fff', fontWeight: 'bold' }}
                      />
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, minWidth: 160 }}>
                        <LinearProgress
                          variant="determinate"
                          value={s.percentage}
                          sx={{
                            flexGrow: 1,
                            height: 8,
                            borderRadius: 4,
                            bgcolor: alpha(gradeColor(s.percentage), 0.15),
                            '& .MuiLinearProgress-bar': {
                              bgcolor: gradeColor(s.percentage),
                              borderRadius: 4,
                            },
                          }}
                        />
                        <Typography variant="body2" fontWeight="bold" sx={{ minWidth: 36 }}>
                          {s.percentage}%
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell align="center">
                      {s.trend === 'up' ? (
                        <TrendingUp sx={{ color: GREEN }} />
                      ) : (
                        <TrendingDown sx={{ color: RED }} />
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      {/* Recent exam results */}
      <Card>
        <CardContent>
          <Typography variant="h6" fontWeight="bold" gutterBottom>
            Recent Exam Results
          </Typography>
          <TableContainer component={Paper} variant="outlined">
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Exam</TableCell>
                  <TableCell>Subject</TableCell>
                  <TableCell>Date</TableCell>
                  <TableCell align="center">Grade</TableCell>
                  <TableCell align="right">Score</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {child.recentExams.map((exam) => (
                  <TableRow key={exam.id} hover>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Avatar sx={{ bgcolor: alpha(BLUE, 0.12), color: BLUE, width: 36, height: 36 }}>
                          <Grade fontSize="small" />
                        </Avatar>
                        <Typography variant="body2" fontWeight="bold">
                          {exam.exam}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" color="text.secondary">
                        {exam.subject}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" color="text.secondary">
                        {new Date(exam.date).toLocaleDateString()}
                      </Typography>
                    </TableCell>
                    <TableCell align="center">
                      <Chip
                        label={exam.grade}
                        size="small"
                        sx={{ bgcolor: gradeColor(exam.percentage), color: '#fff', fontWeight: 'bold' }}
                      />
                    </TableCell>
                    <TableCell align="right">
                      <Typography variant="body2" fontWeight="bold">
                        {exam.percentage}%
                      </Typography>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>
    </Box>
  );
};

export default AcademicProgress;
