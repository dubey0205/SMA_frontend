import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Avatar,
  IconButton, 
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  LinearProgress,
  TextField,
} from '@mui/material';
import {
  CheckCircle,
  Cancel,
  Schedule,
  Person,
  Save,
  History,
} from '@mui/icons-material';
import toast from 'react-hot-toast';
import { useAuth } from '../../contexts/AuthContext';
import { UserRole } from '../../types';
import type { Student } from '../../types';
import { AttendanceStatus } from '../../types';

const AttendanceManagement: React.FC = () => {
  const { user } = useAuth();
  const [selectedClass, setSelectedClass] = useState('1');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [attendanceData, setAttendanceData] = useState<Record<string, AttendanceStatus>>({});
  const [openHistoryDialog, setOpenHistoryDialog] = useState(false);
  const [saving, setSaving] = useState(false);
  // Saved snapshots keyed by "class|date" so marked attendance survives saving
  // and the "last saved" state is visible (in-memory store for the demo).
  const [savedAttendance, setSavedAttendance] = useState<Record<string, Record<string, AttendanceStatus>>>({});

  // Check if current user is a student
  const isStudent = user?.role === UserRole.STUDENT;

  // Mock attendance history data
  const attendanceHistory = [
    {
      id: '1',
      date: '2026-01-15',
      class: 'Grade 10A',
      totalStudents: 32,
      present: 28,
      absent: 2,
      late: 1,
      excused: 1,
      attendanceRate: 87.5,
    },
    {
      id: '2',
      date: '2026-01-14',
      class: 'Grade 10A',
      totalStudents: 32,
      present: 30,
      absent: 1,
      late: 0,
      excused: 1,
      attendanceRate: 93.8,
    },
    {
      id: '3',
      date: '2026-01-13',
      class: 'Grade 10A',
      totalStudents: 32,
      present: 29,
      absent: 2,
      late: 1,
      excused: 0,
      attendanceRate: 90.6,
    },
    {
      id: '4',
      date: '2026-01-12',
      class: 'Grade 10A',
      totalStudents: 32,
      present: 31,
      absent: 0,
      late: 1,
      excused: 0,
      attendanceRate: 96.9,
    },
    {
      id: '5',
      date: '2026-01-11',
      class: 'Grade 10A',
      totalStudents: 32,
      present: 27,
      absent: 3,
      late: 2,
      excused: 0,
      attendanceRate: 84.4,
    },
  ];

  // Mock data
  const classes = [
    { id: '1', name: 'Grade 10A', teacher: 'Sarah Johnson' },
    { id: '2', name: 'Grade 9B', teacher: 'Michael Brown' },
    { id: '3', name: 'Grade 11A', teacher: 'Emma Davis' },
  ];

  const students: Student[] = [
    {
      id: '1',
      email: 'emma.johnson@school.com',
      firstName: 'Emma',
      lastName: 'Johnson',
      role: UserRole.STUDENT,
      isActive: true,
      createdAt: '2026-01-15T10:00:00Z',
      studentId: 'STU001',
      grade: 'Grade 10',
      section: 'A',
      parentId: 'PAR001',
      dateOfBirth: '2008-05-15',
      address: '123 Main St, City',
      emergencyContact: '+91 98765 43210',
      avatar: 'EJ',
    },
    {
      id: '2',
      email: 'mike.smith@school.com',
      firstName: 'Mike',
      lastName: 'Smith',
      role: UserRole.STUDENT,
      isActive: true,
      createdAt: '2026-01-10T10:00:00Z',
      studentId: 'STU002',
      grade: 'Grade 10',
      section: 'A',
      parentId: 'PAR002',
      dateOfBirth: '2009-03-22',
      address: '456 Oak Ave, Town',
      emergencyContact: '+91 98341 56456',
      avatar: 'MS',
    },
    {
      id: '3',
      email: 'sarah.wilson@school.com',
      firstName: 'Sarah',
      lastName: 'Wilson',
      role: UserRole.STUDENT,
      isActive: true,
      createdAt: '2026-01-20T10:00:00Z',
      studentId: 'STU003',
      grade: 'Grade 10',
      section: 'A',
      parentId: 'PAR003',
      dateOfBirth: '2007-08-10',
      address: '789 Pine Rd, Village',
      emergencyContact: '+91 97412 30789',
      avatar: 'SW',
    },
    {
      id: '4',
      email: 'alex.chen@school.com',
      firstName: 'Alex',
      lastName: 'Chen',
      role: UserRole.STUDENT,
      isActive: true,
      createdAt: '2026-01-18T10:00:00Z',
      studentId: 'STU004',
      grade: 'Grade 10',
      section: 'A',
      parentId: 'PAR004',
      dateOfBirth: '2008-11-05',
      address: '321 Elm St, City',
      emergencyContact: '+91 96123 40321',
      avatar: 'AC',
    },
    {
      id: '5',
      email: 'lisa.garcia@school.com',
      firstName: 'Lisa',
      lastName: 'Garcia',
      role: UserRole.STUDENT,
      isActive: true,
      createdAt: '2026-01-22T10:00:00Z',
      studentId: 'STU005',
      grade: 'Grade 10',
      section: 'A',
      parentId: 'PAR005',
      dateOfBirth: '2008-07-12',
      address: '654 Maple Dr, Town',
      emergencyContact: '+91 95432 10654',
      avatar: 'LG',
    },
    // Emma Student (student@school.com)
    {
      id: '6',
      email: 'student@school.com',
      firstName: 'Emma',
      lastName: 'Student',
      role: UserRole.STUDENT,
      isActive: true,
      createdAt: '2026-01-15T10:00:00Z',
      studentId: 'STU006',
      grade: 'Grade 10',
      section: 'A',
      parentId: 'PAR006',
      dateOfBirth: '2008-03-15',
      address: '789 Student St, City',
      emergencyContact: '+91 94327 80789',
      avatar: 'ES',
    },
  ];

  const filteredStudents = students.filter(student => {
    // If user is a student, only show their own attendance
    if (isStudent) {
      const studentName = `${user?.firstName} ${user?.lastName}`;
      const currentStudentName = `${student.firstName} ${student.lastName}`;
      if (currentStudentName !== studentName) {
        return false;
      }
    }
    
    // For teachers, filter by class selection
    return selectedClass === '1' || student.grade === 'Grade 10';
  });

  const handleAttendanceChange = (studentId: string, status: AttendanceStatus) => {
    setAttendanceData(prev => ({
      ...prev,
      [studentId]: status,
    }));
  };

  const handleSaveAttendance = async () => {
    const markedCount = Object.keys(attendanceData).length;
    setSaving(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    // Persist the snapshot (keyed by class + date) instead of discarding it, and
    // keep the marks on screen so the save clearly succeeded.
    setSavedAttendance(prev => ({
      ...prev,
      [`${selectedClass}|${selectedDate}`]: { ...attendanceData },
    }));
    setSaving(false);
    toast.success(`Attendance saved for ${markedCount} student${markedCount === 1 ? '' : 's'} on ${selectedDate}.`);
  };

  const isCurrentSheetSaved =
    Object.keys(attendanceData).length > 0 &&
    JSON.stringify(savedAttendance[`${selectedClass}|${selectedDate}`] ?? {}) === JSON.stringify(attendanceData);

  const getAttendanceColor = (status: AttendanceStatus) => {
    switch (status) {
      case AttendanceStatus.PRESENT: return 'success';
      case AttendanceStatus.ABSENT: return 'error';
      case AttendanceStatus.LATE: return 'warning';
      case AttendanceStatus.EXCUSED: return 'info';
      default: return 'default';
    }
  };

  const getAttendanceIcon = (status: AttendanceStatus) => {
    switch (status) {
      case AttendanceStatus.PRESENT: return <CheckCircle />;
      case AttendanceStatus.ABSENT: return <Cancel />;
      case AttendanceStatus.LATE: return <Schedule />;
      case AttendanceStatus.EXCUSED: return <Person />;
      default: return undefined;
    }
  };

  const presentCount = Object.values(attendanceData).filter(status => status === AttendanceStatus.PRESENT).length;
  const absentCount = Object.values(attendanceData).filter(status => status === AttendanceStatus.ABSENT).length;
  const lateCount = Object.values(attendanceData).filter(status => status === AttendanceStatus.LATE).length;
  const excusedCount = Object.values(attendanceData).filter(status => status === AttendanceStatus.EXCUSED).length;

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
          {isStudent ? 'My Attendance' : 'Attendance Management'}
        </Typography>
        <Typography variant="body1" color="text.secondary">
          {isStudent 
            ? 'View your attendance records and track your school presence.'
            : 'Mark and manage student attendance for your classes.'
          }
        </Typography>
      </Box>

      {/* Class and Date Selection */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, alignItems: 'center' }}>
            {!isStudent && (
              <Box sx={{ flex: '1 1 300px', minWidth: 0 }}>
                <FormControl fullWidth>
                  <InputLabel>Select Class</InputLabel>
                  <Select
                    value={selectedClass}
                    label="Select Class"
                    onChange={(e) => setSelectedClass(e.target.value)}
                  >
                    {classes.map((cls) => (
                      <MenuItem key={cls.id} value={cls.id}>
                        {cls.name} - {cls.teacher}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Box>
            )}
            <Box sx={{ flex: '1 1 200px', minWidth: 0 }}>
              <TextField
                fullWidth
                type="date"
                label="Date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                InputLabelProps={{ shrink: true }}
              />
            </Box>
            <Box sx={{ flex: '1 1 200px', minWidth: 0 }}>
              <Button
                variant="outlined"
                fullWidth
                startIcon={<History />}
                onClick={() => setOpenHistoryDialog(true)}
              >
                View History
              </Button>
            </Box>
          </Box>
        </CardContent>
      </Card>

      {selectedClass && (
        <>
          {/* Attendance Summary */}
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                Attendance Summary
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
                <Chip
                  icon={<CheckCircle />}
                  label={`Present: ${presentCount}`}
                  color="success"
                  variant="outlined"
                />
                <Chip
                  icon={<Cancel />}
                  label={`Absent: ${absentCount}`}
                  color="error"
                  variant="outlined"
                />
                <Chip
                  icon={<Schedule />}
                  label={`Late: ${lateCount}`}
                  color="warning"
                  variant="outlined"
                />
                <Chip
                  icon={<Person />}
                  label={`Excused: ${excusedCount}`}
                  color="info"
                  variant="outlined"
                />
              </Box>
              {filteredStudents.length > 0 && (
                <Box sx={{ mt: 2 }}>
                  <LinearProgress
                    variant="determinate"
                    value={(presentCount / filteredStudents.length) * 100}
                    sx={{ height: 8, borderRadius: 4 }}
                  />
                  <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
                    Attendance Rate: {((presentCount / filteredStudents.length) * 100).toFixed(1)}%
                  </Typography>
                </Box>
              )}
            </CardContent>
          </Card>

          {/* Attendance Table - Different views for students vs teachers */}
          {!isStudent ? (
            // Teacher view - Mark attendance
            <Card sx={{ mb: 3 }}>
              <CardContent>
                <Typography variant="h6" fontWeight="bold" gutterBottom>
                  Mark Attendance
                </Typography>
                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell>Student</TableCell>
                        <TableCell>Student ID</TableCell>
                        <TableCell align="center">Present</TableCell>
                        <TableCell align="center">Absent</TableCell>
                        <TableCell align="center">Late</TableCell>
                        <TableCell align="center">Excused</TableCell>
                        <TableCell>Current Status</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {filteredStudents.map((student) => (
                        <TableRow key={student.id}>
                          <TableCell>
                            <Box sx={{ display: 'flex', alignItems: 'center' }}>
                              <Avatar sx={{ mr: 2, bgcolor: 'primary.main' }}>
                                {student.avatar}
                              </Avatar>
                              <Box>
                                <Typography variant="subtitle2" fontWeight="bold">
                                  {student.firstName} {student.lastName}
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                  {student.email}
                                </Typography>
                              </Box>
                            </Box>
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2" fontWeight="bold">
                              {student.studentId}
                            </Typography>
                          </TableCell>
                          <TableCell align="center">
                            <IconButton
                              aria-label={`Mark ${student.firstName} present`}
                              onClick={() => handleAttendanceChange(student.id, AttendanceStatus.PRESENT)}
                              color={attendanceData[student.id] === AttendanceStatus.PRESENT ? 'success' : 'default'}
                            >
                              <CheckCircle />
                            </IconButton>
                          </TableCell>
                          <TableCell align="center">
                            <IconButton
                              aria-label={`Mark ${student.firstName} absent`}
                              onClick={() => handleAttendanceChange(student.id, AttendanceStatus.ABSENT)}
                              color={attendanceData[student.id] === AttendanceStatus.ABSENT ? 'error' : 'default'}
                            >
                              <Cancel />
                            </IconButton>
                          </TableCell>
                          <TableCell align="center">
                            <IconButton
                              aria-label={`Mark ${student.firstName} late`}
                              onClick={() => handleAttendanceChange(student.id, AttendanceStatus.LATE)}
                              color={attendanceData[student.id] === AttendanceStatus.LATE ? 'warning' : 'default'}
                            >
                              <Schedule />
                            </IconButton>
                          </TableCell>
                          <TableCell align="center">
                            <IconButton
                              aria-label={`Mark ${student.firstName} excused`}
                              onClick={() => handleAttendanceChange(student.id, AttendanceStatus.EXCUSED)}
                              color={attendanceData[student.id] === AttendanceStatus.EXCUSED ? 'info' : 'default'}
                            >
                              <Person />
                            </IconButton>
                          </TableCell>
                          <TableCell>
                            {attendanceData[student.id] ? (
                              <Chip
                                label={attendanceData[student.id]}
                                size="small"
                                color={getAttendanceColor(attendanceData[student.id])}
                                icon={getAttendanceIcon(attendanceData[student.id])}
                              />
                            ) : (
                              <Typography variant="body2" color="text.secondary">
                                Not marked
                              </Typography>
                            )}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </CardContent>
            </Card>
          ) : (
            // Student view - View attendance records
            <Card sx={{ mb: 3 }}>
              <CardContent>
                <Typography variant="h6" fontWeight="bold" gutterBottom>
                  My Attendance Records
                </Typography>
                <TableContainer>
                  <Table>
                    <TableHead>
                      <TableRow>
                        <TableCell>Date</TableCell>
                        <TableCell>Subject</TableCell>
                        <TableCell>Status</TableCell>
                        <TableCell>Remarks</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {filteredStudents.map((student) => (
                        <TableRow key={student.id}>
                          <TableCell>
                            <Typography variant="body2" fontWeight="bold">
                              {selectedDate}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2">
                              Mathematics
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Chip
                              label="Present"
                              size="small"
                              color="success"
                              icon={<CheckCircle />}
                            />
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2" color="text.secondary">
                              On time
                            </Typography>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </CardContent>
            </Card>
          )}

          {/* Save Button - Only for teachers */}
          {!isStudent && (
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
              <Button
                variant="contained"
                size="large"
                startIcon={isCurrentSheetSaved ? <CheckCircle /> : <Save />}
                color={isCurrentSheetSaved ? 'success' : 'primary'}
                onClick={handleSaveAttendance}
                disabled={saving || Object.keys(attendanceData).length === 0}
                sx={{ px: 4, py: 1.5 }}
              >
                {saving ? 'Saving...' : isCurrentSheetSaved ? 'Saved ✓ — Save Again' : 'Save Attendance'}
              </Button>
              {isCurrentSheetSaved && (
                <Typography variant="caption" color="success.main">
                  Attendance recorded for {selectedDate}.
                </Typography>
              )}
            </Box>
          )}
        </>
      )}

      {/* Attendance History Dialog */}
      <Dialog open={openHistoryDialog} onClose={() => setOpenHistoryDialog(false)} maxWidth="lg" fullWidth>
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <Box sx={{ display: 'flex', alignItems: 'center' }}>
              <History sx={{ mr: 1 }} />
              <Typography variant="h6">Attendance History</Typography>
            </Box>
            <Typography variant="body2" color="text.secondary">
              Grade 10A - Last 5 Days
            </Typography>
          </Box>
        </DialogTitle>
        <DialogContent>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Date</TableCell>
                  <TableCell>Class</TableCell>
                  <TableCell align="center">Total Students</TableCell>
                  <TableCell align="center">Present</TableCell>
                  <TableCell align="center">Absent</TableCell>
                  <TableCell align="center">Late</TableCell>
                  <TableCell align="center">Excused</TableCell>
                  <TableCell align="center">Attendance Rate</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {attendanceHistory.map((record) => (
                  <TableRow key={record.id} hover>
                    <TableCell>
                      <Typography variant="body2" fontWeight="bold">
                        {new Date(record.date).toLocaleDateString()}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">
                        {record.class}
                      </Typography>
                    </TableCell>
                    <TableCell align="center">
                      <Typography variant="body2" fontWeight="bold">
                        {record.totalStudents}
                      </Typography>
                    </TableCell>
                    <TableCell align="center">
                      <Chip
                        label={record.present}
                        size="small"
                        color="success"
                        variant="outlined"
                      />
                    </TableCell>
                    <TableCell align="center">
                      <Chip
                        label={record.absent}
                        size="small"
                        color="error"
                        variant="outlined"
                      />
                    </TableCell>
                    <TableCell align="center">
                      <Chip
                        label={record.late}
                        size="small"
                        color="warning"
                        variant="outlined"
                      />
                    </TableCell>
                    <TableCell align="center">
                      <Chip
                        label={record.excused}
                        size="small"
                        color="info"
                        variant="outlined"
                      />
                    </TableCell>
                    <TableCell align="center">
                      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Typography variant="body2" fontWeight="bold" sx={{ mr: 1 }}>
                          {record.attendanceRate}%
                        </Typography>
                        <LinearProgress
                          variant="determinate"
                          value={record.attendanceRate}
                          sx={{ width: 60, height: 6, borderRadius: 3 }}
                          color={record.attendanceRate >= 90 ? 'success' : record.attendanceRate >= 80 ? 'warning' : 'error'}
                        />
                      </Box>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          
          {/* Summary Statistics */}
          <Box sx={{ mt: 3, p: 2, bgcolor: 'grey.50', borderRadius: 2 }}>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Summary Statistics
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
              <Box>
                <Typography variant="body2" color="text.secondary">Average Attendance Rate</Typography>
                <Typography variant="h6" fontWeight="bold" color="primary">
                  {(attendanceHistory.reduce((sum, record) => sum + record.attendanceRate, 0) / attendanceHistory.length).toFixed(1)}%
                </Typography>
              </Box>
              <Box>
                <Typography variant="body2" color="text.secondary">Total Days</Typography>
                <Typography variant="h6" fontWeight="bold">
                  {attendanceHistory.length}
                </Typography>
              </Box>
              <Box>
                <Typography variant="body2" color="text.secondary">Best Day</Typography>
                <Typography variant="h6" fontWeight="bold" color="success.main">
                  {Math.max(...attendanceHistory.map(r => r.attendanceRate))}%
                </Typography>
              </Box>
              <Box>
                <Typography variant="body2" color="text.secondary">Worst Day</Typography>
                <Typography variant="h6" fontWeight="bold" color="error.main">
                  {Math.min(...attendanceHistory.map(r => r.attendanceRate))}%
                </Typography>
              </Box>
            </Box>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenHistoryDialog(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default AttendanceManagement; 