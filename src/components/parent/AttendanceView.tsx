import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Avatar,
  Chip,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  LinearProgress,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
} from '@mui/material';
import {
  CalendarToday,
  CheckCircle,
  Cancel,
  Schedule,
  Person,
  TrendingUp,
  TrendingDown,
  Visibility,
} from '@mui/icons-material';
import { AttendanceStatus } from '../../types';

interface ChildAttendance {
  id: string;
  childId: string;
  childName: string;
  childAvatar: string;
  grade: string;
  section: string;
  date: string;
  status: AttendanceStatus;
  subject?: string;
  teacher?: string;
  remarks?: string;
}

interface AttendanceSummary {
  childId: string;
  childName: string;
  totalDays: number;
  presentDays: number;
  absentDays: number;
  lateDays: number;
  excusedDays: number;
  attendanceRate: number;
  trend: 'up' | 'down' | 'stable';
}

const AttendanceView: React.FC = () => {
  const [selectedChild, setSelectedChild] = useState('all');
  // Default to the month the mock records live in so the table isn't empty on load.
  const [selectedMonth, setSelectedMonth] = useState('2026-01');
  const [openDetailDialog, setOpenDetailDialog] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<ChildAttendance | null>(null);

  // Mock children data
  const children = [
    {
      id: '1',
      name: 'Emma Johnson',
      avatar: 'EJ',
      grade: 'Grade 10',
      section: 'A',
      studentId: 'STU001',
    },
    {
      id: '2',
      name: 'Michael Johnson',
      avatar: 'MJ',
      grade: 'Grade 8',
      section: 'B',
      studentId: 'STU002',
    },
  ];

  // Mock attendance records
  const attendanceRecords: ChildAttendance[] = [
    {
      id: '1',
      childId: '1',
      childName: 'Emma Johnson',
      childAvatar: 'EJ',
      grade: 'Grade 10',
      section: 'A',
      date: '2026-01-15',
      status: AttendanceStatus.PRESENT,
      subject: 'Mathematics',
      teacher: 'Sarah Johnson',
    },
    {
      id: '2',
      childId: '1',
      childName: 'Emma Johnson',
      childAvatar: 'EJ',
      grade: 'Grade 10',
      section: 'A',
      date: '2026-01-14',
      status: AttendanceStatus.PRESENT,
      subject: 'Physics',
      teacher: 'Michael Brown',
    },
    {
      id: '3',
      childId: '1',
      childName: 'Emma Johnson',
      childAvatar: 'EJ',
      grade: 'Grade 10',
      section: 'A',
      date: '2026-01-13',
      status: AttendanceStatus.LATE,
      subject: 'Chemistry',
      teacher: 'Emma Davis',
      remarks: 'Arrived 15 minutes late',
    },
    {
      id: '4',
      childId: '2',
      childName: 'Michael Johnson',
      childAvatar: 'MJ',
      grade: 'Grade 8',
      section: 'B',
      date: '2026-01-15',
      status: AttendanceStatus.PRESENT,
      subject: 'English',
      teacher: 'Lisa Wilson',
    },
    {
      id: '5',
      childId: '2',
      childName: 'Michael Johnson',
      childAvatar: 'MJ',
      grade: 'Grade 8',
      section: 'B',
      date: '2026-01-14',
      status: AttendanceStatus.ABSENT,
      subject: 'Mathematics',
      teacher: 'David Chen',
      remarks: 'Sick leave',
    },
    {
      id: '6',
      childId: '2',
      childName: 'Michael Johnson',
      childAvatar: 'MJ',
      grade: 'Grade 8',
      section: 'B',
      date: '2026-01-13',
      status: AttendanceStatus.PRESENT,
      subject: 'Science',
      teacher: 'Alex Garcia',
    },
  ];

  // Calculate attendance summaries
  const attendanceSummaries: AttendanceSummary[] = children.map(child => {
    const childRecords = attendanceRecords.filter(record => record.childId === child.id);
    const totalDays = childRecords.length;
    const presentDays = childRecords.filter(r => r.status === AttendanceStatus.PRESENT).length;
    const absentDays = childRecords.filter(r => r.status === AttendanceStatus.ABSENT).length;
    const lateDays = childRecords.filter(r => r.status === AttendanceStatus.LATE).length;
    const excusedDays = childRecords.filter(r => r.status === AttendanceStatus.EXCUSED).length;
    const attendanceRate = totalDays > 0 ? (presentDays / totalDays) * 100 : 0;

    return {
      childId: child.id,
      childName: child.name,
      totalDays,
      presentDays,
      absentDays,
      lateDays,
      excusedDays,
      attendanceRate,
      trend: attendanceRate >= 90 ? 'up' : attendanceRate >= 80 ? 'stable' : 'down',
    };
  });

  const filteredRecords = attendanceRecords.filter(record => 
    (selectedChild === 'all' || record.childId === selectedChild) &&
    record.date.startsWith(selectedMonth)
  );

  const getStatusColor = (status: AttendanceStatus) => {
    switch (status) {
      case AttendanceStatus.PRESENT: return 'success';
      case AttendanceStatus.ABSENT: return 'error';
      case AttendanceStatus.LATE: return 'warning';
      case AttendanceStatus.EXCUSED: return 'info';
      default: return 'default';
    }
  };

  const getStatusIcon = (status: AttendanceStatus) => {
    switch (status) {
      case AttendanceStatus.PRESENT: return <CheckCircle />;
      case AttendanceStatus.ABSENT: return <Cancel />;
      case AttendanceStatus.LATE: return <Schedule />;
      case AttendanceStatus.EXCUSED: return <Person />;
      default: return undefined;
    }
  };

  const handleViewDetails = (record: ChildAttendance) => {
    setSelectedRecord(record);
    setOpenDetailDialog(true);
  };

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
          Children's Attendance
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Monitor your children's attendance and track their school presence.
        </Typography>
      </Box>

      {/* Filters */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3 }}>
            <FormControl fullWidth>
              <InputLabel>Select Child</InputLabel>
              <Select
                value={selectedChild}
                label="Select Child"
                onChange={(e) => setSelectedChild(e.target.value)}
              >
                <MenuItem value="all">All Children</MenuItem>
                {children.map((child) => (
                  <MenuItem key={child.id} value={child.id}>
                    {child.name} - {child.grade} {child.section}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <FormControl fullWidth>
              <InputLabel>Select Month</InputLabel>
              <Select
                value={selectedMonth}
                label="Select Month"
                onChange={(e) => setSelectedMonth(e.target.value)}
              >
                <MenuItem value="2026-01">January 2026</MenuItem>
                <MenuItem value="2025-12">December 2025</MenuItem>
                <MenuItem value="2025-11">November 2025</MenuItem>
              </Select>
            </FormControl>
          </Box>
        </CardContent>
      </Card>

      {/* Attendance Summary Cards */}
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3, mb: 3 }}>
        {attendanceSummaries.map((summary) => (
          <Card key={summary.childId}>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Avatar sx={{ mr: 2, bgcolor: 'primary.main' }}>
                  {children.find(c => c.id === summary.childId)?.avatar}
                </Avatar>
                <Box sx={{ flexGrow: 1 }}>
                  <Typography variant="h6" fontWeight="bold">
                    {summary.childName}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {children.find(c => c.id === summary.childId)?.grade} {children.find(c => c.id === summary.childId)?.section}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  {summary.trend === 'up' && <TrendingUp color="success" />}
                  {summary.trend === 'down' && <TrendingDown color="error" />}
                  {summary.trend === 'stable' && <TrendingUp color="warning" />}
                </Box>
              </Box>

              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                <Box>
                  <Typography variant="h4" fontWeight="bold" color="primary">
                    {summary.attendanceRate.toFixed(1)}%
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Attendance Rate
                  </Typography>
                </Box>
                <Box sx={{ textAlign: 'right' }}>
                  <Typography variant="h6" fontWeight="bold">
                    {summary.presentDays}/{summary.totalDays}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Days Present
                  </Typography>
                </Box>
              </Box>

              <LinearProgress
                variant="determinate"
                value={summary.attendanceRate}
                sx={{ height: 8, borderRadius: 4, mb: 2 }}
                color={summary.attendanceRate >= 90 ? 'success' : summary.attendanceRate >= 80 ? 'warning' : 'error'}
              />

              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                <Chip
                  icon={<CheckCircle />}
                  label={`Present: ${summary.presentDays}`}
                  color="success"
                  size="small"
                  variant="outlined"
                />
                <Chip
                  icon={<Cancel />}
                  label={`Absent: ${summary.absentDays}`}
                  color="error"
                  size="small"
                  variant="outlined"
                />
                <Chip
                  icon={<Schedule />}
                  label={`Late: ${summary.lateDays}`}
                  color="warning"
                  size="small"
                  variant="outlined"
                />
                <Chip
                  icon={<Person />}
                  label={`Excused: ${summary.excusedDays}`}
                  color="info"
                  size="small"
                  variant="outlined"
                />
              </Box>
            </CardContent>
          </Card>
        ))}
      </Box>

      {/* Attendance Records Table */}
      <Card>
        <CardContent>
          <Typography variant="h6" fontWeight="bold" gutterBottom>
            Attendance Records
          </Typography>
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Child</TableCell>
                  <TableCell>Date</TableCell>
                  <TableCell>Subject</TableCell>
                  <TableCell>Teacher</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredRecords.map((record) => (
                  <TableRow key={record.id} hover>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <Avatar sx={{ mr: 2, bgcolor: 'primary.main' }}>
                          {record.childAvatar}
                        </Avatar>
                        <Box>
                          <Typography variant="subtitle2" fontWeight="bold">
                            {record.childName}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {record.grade} {record.section}
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">
                        {new Date(record.date).toLocaleDateString()}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">
                        {record.subject || 'N/A'}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">
                        {record.teacher || 'N/A'}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={record.status}
                        size="small"
                        color={getStatusColor(record.status)}
                        icon={getStatusIcon(record.status)}
                      />
                    </TableCell>
                    <TableCell>
                      <IconButton
                        size="small"
                        onClick={() => handleViewDetails(record)}
                        color="primary"
                      >
                        <Visibility />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      {/* Detail Dialog */}
      <Dialog open={openDetailDialog} onClose={() => setOpenDetailDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <CalendarToday sx={{ mr: 1 }} />
            <Typography variant="h6">Attendance Details</Typography>
          </Box>
        </DialogTitle>
        <DialogContent>
          {selectedRecord && (
            <Box>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                <Avatar sx={{ mr: 2, bgcolor: 'primary.main' }}>
                  {selectedRecord.childAvatar}
                </Avatar>
                <Box>
                  <Typography variant="h6" fontWeight="bold">
                    {selectedRecord.childName}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {selectedRecord.grade} {selectedRecord.section}
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}>
                <Box>
                  <Typography variant="body2" color="text.secondary">Date</Typography>
                  <Typography variant="body1" fontWeight="bold">
                    {new Date(selectedRecord.date).toLocaleDateString()}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">Status</Typography>
                  <Chip
                    label={selectedRecord.status}
                    color={getStatusColor(selectedRecord.status)}
                    icon={getStatusIcon(selectedRecord.status)}
                    sx={{ mt: 0.5 }}
                  />
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">Subject</Typography>
                  <Typography variant="body1">
                    {selectedRecord.subject || 'N/A'}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2" color="text.secondary">Teacher</Typography>
                  <Typography variant="body1">
                    {selectedRecord.teacher || 'N/A'}
                  </Typography>
                </Box>
                {selectedRecord.remarks && (
                  <Box sx={{ gridColumn: '1 / -1' }}>
                    <Typography variant="body2" color="text.secondary">Remarks</Typography>
                    <Typography variant="body1">
                      {selectedRecord.remarks}
                    </Typography>
                  </Box>
                )}
              </Box>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDetailDialog(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default AttendanceView; 