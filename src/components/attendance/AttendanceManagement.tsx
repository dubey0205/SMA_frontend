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
import type { Student } from '../../types';
import { AttendanceStatus } from '../../types';

const AttendanceManagement: React.FC = () => {
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [attendanceData, setAttendanceData] = useState<Record<string, AttendanceStatus>>({});
  const [openHistoryDialog, setOpenHistoryDialog] = useState(false);
  const [saving, setSaving] = useState(false);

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
      role: 'student' as any,
      isActive: true,
      createdAt: '2024-01-15T10:00:00Z',
      studentId: 'STU001',
      grade: 'Grade 10',
      section: 'A',
      parentId: 'PAR001',
      dateOfBirth: '2008-05-15',
      address: '123 Main St, City',
      emergencyContact: '+1-555-0123',
      avatar: 'EJ',
    },
    {
      id: '2',
      email: 'mike.smith@school.com',
      firstName: 'Mike',
      lastName: 'Smith',
      role: 'student' as any,
      isActive: true,
      createdAt: '2024-01-10T10:00:00Z',
      studentId: 'STU002',
      grade: 'Grade 10',
      section: 'A',
      parentId: 'PAR002',
      dateOfBirth: '2009-03-22',
      address: '456 Oak Ave, Town',
      emergencyContact: '+1-555-0456',
      avatar: 'MS',
    },
    {
      id: '3',
      email: 'sarah.wilson@school.com',
      firstName: 'Sarah',
      lastName: 'Wilson',
      role: 'student' as any,
      isActive: true,
      createdAt: '2024-01-20T10:00:00Z',
      studentId: 'STU003',
      grade: 'Grade 10',
      section: 'A',
      parentId: 'PAR003',
      dateOfBirth: '2007-08-10',
      address: '789 Pine Rd, Village',
      emergencyContact: '+1-555-0789',
      avatar: 'SW',
    },
  ];

  const filteredStudents = students.filter(student => 
    selectedClass === '1' || student.grade === 'Grade 10'
  );

  const handleAttendanceChange = (studentId: string, status: AttendanceStatus) => {
    setAttendanceData(prev => ({
      ...prev,
      [studentId]: status,
    }));
  };

  const handleSaveAttendance = async () => {
    setSaving(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    setSaving(false);
    // Reset attendance data
    setAttendanceData({});
  };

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
          Attendance Management
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Mark and manage student attendance for your classes.
        </Typography>
      </Box>

      {/* Class and Date Selection */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, alignItems: 'center' }}>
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

          {/* Attendance Table */}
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
                      <TableCell>Present</TableCell>
                      <TableCell>Absent</TableCell>
                      <TableCell>Late</TableCell>
                      <TableCell>Excused</TableCell>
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
                                                 <TableCell>
                           <IconButton
                             onClick={() => handleAttendanceChange(student.id, AttendanceStatus.PRESENT)}
                             color={attendanceData[student.id] === AttendanceStatus.PRESENT ? 'success' : 'default'}
                           >
                             <CheckCircle />
                           </IconButton>
                         </TableCell>
                         <TableCell>
                           <IconButton
                             onClick={() => handleAttendanceChange(student.id, AttendanceStatus.ABSENT)}
                             color={attendanceData[student.id] === AttendanceStatus.ABSENT ? 'error' : 'default'}
                           >
                             <Cancel />
                           </IconButton>
                         </TableCell>
                         <TableCell>
                           <IconButton
                             onClick={() => handleAttendanceChange(student.id, AttendanceStatus.LATE)}
                             color={attendanceData[student.id] === AttendanceStatus.LATE ? 'warning' : 'default'}
                           >
                             <Schedule />
                           </IconButton>
                         </TableCell>
                         <TableCell>
                           <IconButton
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

          {/* Save Button */}
          <Box sx={{ display: 'flex', justifyContent: 'center' }}>
            <Button
              variant="contained"
              size="large"
              startIcon={<Save />}
              onClick={handleSaveAttendance}
              disabled={saving || Object.keys(attendanceData).length === 0}
              sx={{ px: 4, py: 1.5 }}
            >
              {saving ? 'Saving...' : 'Save Attendance'}
            </Button>
          </Box>
        </>
      )}

      {/* Attendance History Dialog */}
      <Dialog open={openHistoryDialog} onClose={() => setOpenHistoryDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <History sx={{ mr: 1 }} />
            Attendance History
          </Box>
        </DialogTitle>
        <DialogContent>
          <Typography variant="body1" color="text.secondary">
            Attendance history feature will be implemented here.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenHistoryDialog(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default AttendanceManagement; 