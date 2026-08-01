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
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Avatar,
  Alert,
  Snackbar,
} from '@mui/material';
import {
  Add,
  Edit,
  Save,
  Person,
} from '@mui/icons-material';
import { useAuth } from '../../contexts/AuthContext';
import { UserRole } from '../../types';
import type { Student } from '../../types';
import { BRAND } from '../../config/brandColors';

interface Grade {
  id: string;
  studentId: string;
  studentName: string;
  subject: string;
  assignment: string;
  grade: string;
  percentage: number;
  maxScore: number;
  score: number;
  date: string;
}

const GradeManagement: React.FC = () => {
  const { user } = useAuth();
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');
  const [selectedAssignment, setSelectedAssignment] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const [editingGrade, setEditingGrade] = useState<Grade | null>(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' });

  // Check if current user is a student
  const isStudent = user?.role === UserRole.STUDENT;

  // Mock data
  const classes = [
    { id: '1', name: 'Grade 10A', subject: 'Mathematics' },
    { id: '2', name: 'Grade 9B', subject: 'Physics' },
    { id: '3', name: 'Grade 11C', subject: 'Chemistry' },
  ];

  const subjects = ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'History', 'English'];
  const assignments = ['Quiz 1', 'Midterm Exam', 'Final Exam', 'Lab Report', 'Homework', 'Project'];

  const students: Student[] = [
    {
      id: '1',
      email: 'vivaan.reddy@school.com',
      firstName: 'Vivaan',
      lastName: 'Reddy',
      role: UserRole.STUDENT,
      isActive: true,
      createdAt: '2026-07-15T10:00:00Z',
      studentId: 'STU001',
      grade: 'Grade 10',
      section: 'A',
      parentId: 'PAR001',
      dateOfBirth: '2008-05-15',
      address: '12 MG Road, Pune',
      emergencyContact: '+91 98765 43210',
      avatar: 'VR',
    },
    {
      id: '2',
      email: 'diya.menon@school.com',
      firstName: 'Diya',
      lastName: 'Menon',
      role: UserRole.STUDENT,
      isActive: true,
      createdAt: '2026-07-10T10:00:00Z',
      studentId: 'STU002',
      grade: 'Grade 10',
      section: 'A',
      parentId: 'PAR002',
      dateOfBirth: '2009-03-22',
      address: '45 Residency Road, Bengaluru',
      emergencyContact: '+91 98341 56456',
      avatar: 'DM',
    },
    {
      id: '3',
      email: 'kabir.nair@school.com',
      firstName: 'Kabir',
      lastName: 'Nair',
      role: UserRole.STUDENT,
      isActive: true,
      createdAt: '2026-07-20T10:00:00Z',
      studentId: 'STU003',
      grade: 'Grade 10',
      section: 'A',
      parentId: 'PAR003',
      dateOfBirth: '2007-08-10',
      address: '8 Marine Drive, Kochi',
      emergencyContact: '+91 97412 30789',
      avatar: 'KN',
    },
  ];

  const [grades, setGrades] = useState<Grade[]>([
    {
      id: '1',
      studentId: '1',
      studentName: 'Vivaan Reddy',
      subject: 'Mathematics',
      assignment: 'Quiz 1',
      grade: 'A',
      percentage: 92,
      maxScore: 100,
      score: 92,
      date: '2026-07-15',
    },
    {
      id: '2',
      studentId: '2',
      studentName: 'Diya Menon',
      subject: 'Mathematics',
      assignment: 'Quiz 1',
      grade: 'B+',
      percentage: 87,
      maxScore: 100,
      score: 87,
      date: '2026-07-15',
    },
    {
      id: '3',
      studentId: '3',
      studentName: 'Kabir Nair',
      subject: 'Mathematics',
      assignment: 'Quiz 1',
      grade: 'A-',
      percentage: 89,
      maxScore: 100,
      score: 89,
      date: '2026-07-15',
    },
    // Grades for Aanya Student (student@school.com)
    {
      id: '4',
      studentId: '4',
      studentName: 'Aanya Student',
      subject: 'Mathematics',
      assignment: 'Quiz 1',
      grade: 'A+',
      percentage: 95,
      maxScore: 100,
      score: 95,
      date: '2026-07-15',
    },
    {
      id: '5',
      studentId: '4',
      studentName: 'Aanya Student',
      subject: 'Physics',
      assignment: 'Midterm Exam',
      grade: 'A',
      percentage: 88,
      maxScore: 100,
      score: 88,
      date: '2026-07-10',
    },
    {
      id: '6',
      studentId: '4',
      studentName: 'Aanya Student',
      subject: 'English',
      assignment: 'Essay Assignment',
      grade: 'A-',
      percentage: 85,
      maxScore: 100,
      score: 85,
      date: '2026-07-12',
    },
    {
      id: '7',
      studentId: '4',
      studentName: 'Aanya Student',
      subject: 'Chemistry',
      assignment: 'Lab Report',
      grade: 'B+',
      percentage: 82,
      maxScore: 100,
      score: 82,
      date: '2026-07-08',
    },
  ]);

  const filteredGrades = grades.filter(grade => {
    // If user is a student, only show their own grades
    if (isStudent) {
      const studentName = `${user?.firstName} ${user?.lastName}`;
      if (grade.studentName !== studentName) {
        return false;
      }
    }
    
    const matchesClass = !selectedClass || grade.subject === classes.find(c => c.id === selectedClass)?.subject;
    const matchesSubject = !selectedSubject || grade.subject === selectedSubject;
    const matchesAssignment = !selectedAssignment || grade.assignment === selectedAssignment;
    return matchesClass && matchesSubject && matchesAssignment;
  });

  const getGradeColor = (grade: string) => {
    switch (grade) {
      case 'A+':
      case 'A':
        return BRAND.green;
      case 'A-':
      case 'B+':
        return BRAND.blue;
      case 'B':
      case 'B-':
        return BRAND.blue;
      case 'C+':
      case 'C':
        return BRAND.red;
      default:
        return BRAND.grey;
    }
  };

  // Derive a letter grade from a percentage (used when saving).
  const letterFromPercentage = (pct: number): string => {
    if (pct >= 90) return 'A+';
    if (pct >= 85) return 'A';
    if (pct >= 80) return 'A-';
    if (pct >= 75) return 'B+';
    if (pct >= 70) return 'B';
    if (pct >= 60) return 'C';
    return 'F';
  };

  const handleAddGrade = () => {
    // Seed an empty, editable draft so the Add dialog fields work.
    setEditingGrade({
      id: '',
      studentId: '',
      studentName: '',
      subject: '',
      assignment: '',
      grade: '',
      percentage: 0,
      maxScore: 100,
      score: 0,
      date: new Date().toISOString().slice(0, 10),
    });
    setOpenDialog(true);
  };

  const handleEditGrade = (grade: Grade) => {
    setEditingGrade({ ...grade });
    setOpenDialog(true);
  };

  // A draft is valid once a student, subject and a score within [0, maxScore] are set.
  const isGradeValid = (g: Grade | null): g is Grade =>
    !!g && !!g.studentId && !!g.subject && g.maxScore > 0 && g.score >= 0 && g.score <= g.maxScore;

  const handleSaveGrade = (gradeData: Grade | null) => {
    if (!isGradeValid(gradeData)) {
      setSnackbar({ open: true, message: 'Please fill student, subject and a valid score.', severity: 'error' });
      return;
    }
    const percentage = Math.round((gradeData.score / gradeData.maxScore) * 100);
    const studentName =
      students.find((s) => s.id === gradeData.studentId)
        ? `${students.find((s) => s.id === gradeData.studentId)!.firstName} ${students.find((s) => s.id === gradeData.studentId)!.lastName}`
        : gradeData.studentName;
    const resolved: Grade = {
      ...gradeData,
      studentName,
      percentage,
      grade: letterFromPercentage(percentage),
    };

    setGrades((prev) => {
      const exists = resolved.id && prev.some((g) => g.id === resolved.id);
      if (exists) {
        return prev.map((g) => (g.id === resolved.id ? resolved : g));
      }
      return [{ ...resolved, id: `grade-${Date.now()}` }, ...prev];
    });
    setSnackbar({ open: true, message: 'Grade saved successfully', severity: 'success' });
    setOpenDialog(false);
    setEditingGrade(null);
  };

  const handleDialogClose = () => {
    setOpenDialog(false);
    setEditingGrade(null);
  };

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
          {isStudent ? 'My Grades' : 'Grade Management'}
        </Typography>
        <Typography variant="body1" color="text.secondary">
          {isStudent 
            ? 'View your academic performance and grades across all subjects.'
            : 'Manage and update student grades for your classes.'
          }
        </Typography>
      </Box>

      {/* Filters - Only show for teachers/admins */}
      {!isStudent && (
        <Card sx={{ mb: 3 }}>
          <CardContent>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, alignItems: 'center' }}>
              <Box sx={{ flex: '1 1 250px', minWidth: 0 }}>
                <FormControl fullWidth>
                  <InputLabel>Select Class</InputLabel>
                  <Select
                    value={selectedClass}
                    label="Select Class"
                    onChange={(e) => setSelectedClass(e.target.value)}
                  >
                    <MenuItem value="">All Classes</MenuItem>
                    {classes.map((cls) => (
                      <MenuItem key={cls.id} value={cls.id}>
                        {cls.name} - {cls.subject}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Box>
              <Box sx={{ flex: '1 1 200px', minWidth: 0 }}>
                <FormControl fullWidth>
                  <InputLabel>Subject</InputLabel>
                  <Select
                    value={selectedSubject}
                    label="Subject"
                    onChange={(e) => setSelectedSubject(e.target.value)}
                  >
                    <MenuItem value="">All Subjects</MenuItem>
                    {subjects.map((subject) => (
                      <MenuItem key={subject} value={subject}>
                        {subject}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Box>
              <Box sx={{ flex: '1 1 200px', minWidth: 0 }}>
                <FormControl fullWidth>
                  <InputLabel>Assignment</InputLabel>
                  <Select
                    value={selectedAssignment}
                    label="Assignment"
                    onChange={(e) => setSelectedAssignment(e.target.value)}
                  >
                    <MenuItem value="">All Assignments</MenuItem>
                    {assignments.map((assignment) => (
                      <MenuItem key={assignment} value={assignment}>
                        {assignment}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Box>
              <Box sx={{ flex: '1 1 150px', minWidth: 0 }}>
                <Button
                  variant="contained"
                  fullWidth
                  startIcon={<Add />}
                  onClick={handleAddGrade}
                >
                  Add Grade
                </Button>
              </Box>
            </Box>
          </CardContent>
        </Card>
      )}

      {/* Simple filters for students */}
      {isStudent && (
        <Card sx={{ mb: 3 }}>
          <CardContent>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, alignItems: 'center' }}>
              <Box sx={{ flex: '1 1 200px', minWidth: 0 }}>
                <FormControl fullWidth>
                  <InputLabel>Subject</InputLabel>
                  <Select
                    value={selectedSubject}
                    label="Subject"
                    onChange={(e) => setSelectedSubject(e.target.value)}
                  >
                    <MenuItem value="">All Subjects</MenuItem>
                    {subjects.map((subject) => (
                      <MenuItem key={subject} value={subject}>
                        {subject}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Box>
              <Box sx={{ flex: '1 1 200px', minWidth: 0 }}>
                <FormControl fullWidth>
                  <InputLabel>Assignment</InputLabel>
                  <Select
                    value={selectedAssignment}
                    label="Assignment"
                    onChange={(e) => setSelectedAssignment(e.target.value)}
                  >
                    <MenuItem value="">All Assignments</MenuItem>
                    {assignments.map((assignment) => (
                      <MenuItem key={assignment} value={assignment}>
                        {assignment}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Box>
            </Box>
          </CardContent>
        </Card>
      )}

      {/* Grades Table */}
      <Card>
        <CardContent>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  {!isStudent && <TableCell>Student</TableCell>}
                  <TableCell>Subject</TableCell>
                  <TableCell>Assignment</TableCell>
                  <TableCell>Grade</TableCell>
                  <TableCell>Score</TableCell>
                  <TableCell>Percentage</TableCell>
                  <TableCell>Date</TableCell>
                  {!isStudent && <TableCell>Actions</TableCell>}
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredGrades.map((grade) => (
                  <TableRow key={grade.id}>
                    {!isStudent && (
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center' }}>
                          <Avatar sx={{ mr: 2, bgcolor: 'primary.main' }}>
                            <Person />
                          </Avatar>
                          <Typography variant="body2" fontWeight="bold">
                            {grade.studentName}
                          </Typography>
                        </Box>
                      </TableCell>
                    )}
                    <TableCell>
                      <Typography variant="body2">{grade.subject}</Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">{grade.assignment}</Typography>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={grade.grade}
                        size="small"
                        sx={{
                          bgcolor: getGradeColor(grade.grade),
                          color: 'white',
                          fontWeight: 'bold',
                        }}
                      />
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">
                        {grade.score}/{grade.maxScore}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2" fontWeight="bold">
                        {grade.percentage}%
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">{grade.date}</Typography>
                    </TableCell>
                    {!isStudent && (
                      <TableCell>
                        <IconButton
                          size="small"
                          onClick={() => handleEditGrade(grade)}
                        >
                          <Edit />
                        </IconButton>
                      </TableCell>
                    )}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      {/* Add/Edit Grade Dialog */}
      <Dialog open={openDialog} onClose={handleDialogClose} maxWidth="sm" fullWidth>
        <DialogTitle>
          {editingGrade?.id ? 'Edit Grade' : 'Add New Grade'}
        </DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 2 }}>
            <FormControl fullWidth>
              <InputLabel>Student</InputLabel>
                             <Select
                 value={editingGrade?.studentId || ''}
                 label="Student"
                 onChange={(e) => setEditingGrade(prev => prev ? { ...prev, studentId: e.target.value } : null)}
               >
                {students.map((student) => (
                  <MenuItem key={student.id} value={student.id}>
                    {student.firstName} {student.lastName}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <FormControl fullWidth>
              <InputLabel>Subject</InputLabel>
                             <Select
                 value={editingGrade?.subject || ''}
                 label="Subject"
                 onChange={(e) => setEditingGrade(prev => prev ? { ...prev, subject: e.target.value } : null)}
               >
                {subjects.map((subject) => (
                  <MenuItem key={subject} value={subject}>
                    {subject}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <FormControl fullWidth>
              <InputLabel>Assignment</InputLabel>
                             <Select
                 value={editingGrade?.assignment || ''}
                 label="Assignment"
                 onChange={(e) => setEditingGrade(prev => prev ? { ...prev, assignment: e.target.value } : null)}
               >
                 {assignments.map((assignment) => (
                   <MenuItem key={assignment} value={assignment}>
                     {assignment}
                   </MenuItem>
                 ))}
               </Select>
             </FormControl>
             <TextField
               fullWidth
               label="Score"
               type="number"
               value={editingGrade?.score || ''}
               onChange={(e) => setEditingGrade(prev => prev ? { ...prev, score: Number(e.target.value) } : null)}
             />
             <TextField
               fullWidth
               label="Max Score"
               type="number"
               value={editingGrade?.maxScore || ''}
               onChange={(e) => setEditingGrade(prev => prev ? { ...prev, maxScore: Number(e.target.value) } : null)}
             />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDialogClose}>Cancel</Button>
          <Button
            variant="contained"
            startIcon={<Save />}
            disabled={!isGradeValid(editingGrade)}
            onClick={() => handleSaveGrade(editingGrade)}
          >
            Save
          </Button>
        </DialogActions>
      </Dialog>

      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={6000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert severity={snackbar.severity} sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default GradeManagement; 