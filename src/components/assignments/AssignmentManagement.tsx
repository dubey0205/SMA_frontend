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
  TextareaAutosize,
} from '@mui/material';
import {
  Add,
  Edit,
  Delete,
  Save,
  Cancel,
  Assignment,
  Person,
  School,
  CalendarToday,
  Description,
} from '@mui/icons-material';
import type { Student } from '../../types';

interface Assignment {
  id: string;
  title: string;
  description: string;
  subject: string;
  classId: string;
  className: string;
  dueDate: string;
  maxScore: number;
  totalStudents: number;
  submittedCount: number;
  status: 'active' | 'completed' | 'draft';
  createdAt: string;
}

const AssignmentManagement: React.FC = () => {
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const [editingAssignment, setEditingAssignment] = useState<Assignment | null>(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' });

  // Mock data
  const classes = [
    { id: '1', name: 'Grade 10A', subject: 'Mathematics' },
    { id: '2', name: 'Grade 9B', subject: 'Physics' },
    { id: '3', name: 'Grade 11C', subject: 'Chemistry' },
  ];

  const subjects = ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'History', 'English'];

  const assignments: Assignment[] = [
    {
      id: '1',
      title: 'Algebra Quiz',
      description: 'Complete the algebra problems covering linear equations and inequalities.',
      subject: 'Mathematics',
      classId: '1',
      className: 'Grade 10A',
      dueDate: '2024-02-15',
      maxScore: 100,
      totalStudents: 32,
      submittedCount: 28,
      status: 'active',
      createdAt: '2024-01-15',
    },
    {
      id: '2',
      title: 'Physics Lab Report',
      description: 'Write a lab report on the experiment conducted in class.',
      subject: 'Physics',
      classId: '2',
      className: 'Grade 9B',
      dueDate: '2024-02-20',
      maxScore: 50,
      totalStudents: 28,
      submittedCount: 15,
      status: 'active',
      createdAt: '2024-01-20',
    },
    {
      id: '3',
      title: 'Chemistry Final Exam',
      description: 'Comprehensive exam covering all topics studied this semester.',
      subject: 'Chemistry',
      classId: '3',
      className: 'Grade 11C',
      dueDate: '2024-02-10',
      maxScore: 100,
      totalStudents: 25,
      submittedCount: 25,
      status: 'completed',
      createdAt: '2024-01-10',
    },
  ];

  const filteredAssignments = assignments.filter(assignment => {
    const matchesClass = !selectedClass || assignment.classId === selectedClass;
    const matchesSubject = !selectedSubject || assignment.subject === selectedSubject;
    const matchesStatus = !selectedStatus || assignment.status === selectedStatus;
    return matchesClass && matchesSubject && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return '#3b82f6';
      case 'completed':
        return '#10b981';
      case 'draft':
        return '#6b7280';
      default:
        return '#6b7280';
    }
  };

  const getSubmissionRate = (submitted: number, total: number) => {
    return Math.round((submitted / total) * 100);
  };

  const handleAddAssignment = () => {
    setEditingAssignment(null);
    setOpenDialog(true);
  };

  const handleEditAssignment = (assignment: Assignment) => {
    setEditingAssignment(assignment);
    setOpenDialog(true);
  };

  const handleDeleteAssignment = (assignmentId: string) => {
    // Simulate deleting assignment
    setSnackbar({ open: true, message: 'Assignment deleted successfully', severity: 'success' });
  };

  const handleSaveAssignment = (assignmentData: Partial<Assignment>) => {
    // Simulate saving assignment
    setSnackbar({ open: true, message: 'Assignment saved successfully', severity: 'success' });
    setOpenDialog(false);
  };

  const handleDialogClose = () => {
    setOpenDialog(false);
    setEditingAssignment(null);
  };

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
          Assignment Management
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Create and manage assignments for your classes.
        </Typography>
      </Box>

      {/* Filters */}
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
                <InputLabel>Status</InputLabel>
                <Select
                  value={selectedStatus}
                  label="Status"
                  onChange={(e) => setSelectedStatus(e.target.value)}
                >
                  <MenuItem value="">All Status</MenuItem>
                  <MenuItem value="active">Active</MenuItem>
                  <MenuItem value="completed">Completed</MenuItem>
                  <MenuItem value="draft">Draft</MenuItem>
                </Select>
              </FormControl>
            </Box>
            <Box sx={{ flex: '1 1 150px', minWidth: 0 }}>
              <Button
                variant="contained"
                fullWidth
                startIcon={<Add />}
                onClick={handleAddAssignment}
              >
                Add Assignment
              </Button>
            </Box>
          </Box>
        </CardContent>
      </Card>

      {/* Assignments Table */}
      <Card>
        <CardContent>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Title</TableCell>
                  <TableCell>Subject</TableCell>
                  <TableCell>Class</TableCell>
                  <TableCell>Due Date</TableCell>
                  <TableCell>Max Score</TableCell>
                  <TableCell>Submissions</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredAssignments.map((assignment) => (
                  <TableRow key={assignment.id}>
                    <TableCell>
                      <Box>
                        <Typography variant="body2" fontWeight="bold">
                          {assignment.title}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {assignment.description.substring(0, 50)}...
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">{assignment.subject}</Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">{assignment.className}</Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">{assignment.dueDate}</Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">{assignment.maxScore}</Typography>
                    </TableCell>
                    <TableCell>
                      <Box>
                        <Typography variant="body2">
                          {assignment.submittedCount}/{assignment.totalStudents}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {getSubmissionRate(assignment.submittedCount, assignment.totalStudents)}%
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={assignment.status}
                        size="small"
                        sx={{
                          bgcolor: getStatusColor(assignment.status),
                          color: 'white',
                          fontWeight: 'bold',
                        }}
                      />
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', gap: 1 }}>
                        <IconButton
                          size="small"
                          onClick={() => handleEditAssignment(assignment)}
                        >
                          <Edit />
                        </IconButton>
                        <IconButton
                          size="small"
                          onClick={() => handleDeleteAssignment(assignment.id)}
                        >
                          <Delete />
                        </IconButton>
                      </Box>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </CardContent>
      </Card>

      {/* Add/Edit Assignment Dialog */}
      <Dialog open={openDialog} onClose={handleDialogClose} maxWidth="md" fullWidth>
        <DialogTitle>
          {editingAssignment ? 'Edit Assignment' : 'Create New Assignment'}
        </DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 2 }}>
            <TextField
              fullWidth
              label="Assignment Title"
              value={editingAssignment?.title || ''}
              onChange={(e) => setEditingAssignment(prev => prev ? { ...prev, title: e.target.value } : null)}
            />
            <TextField
              fullWidth
              label="Description"
              multiline
              rows={4}
              value={editingAssignment?.description || ''}
              onChange={(e) => setEditingAssignment(prev => prev ? { ...prev, description: e.target.value } : null)}
            />
            <Box sx={{ display: 'flex', gap: 2 }}>
              <FormControl fullWidth>
                <InputLabel>Subject</InputLabel>
                <Select
                  value={editingAssignment?.subject || ''}
                  label="Subject"
                  onChange={(e) => setEditingAssignment(prev => prev ? { ...prev, subject: e.target.value } : null)}
                >
                  {subjects.map((subject) => (
                    <MenuItem key={subject} value={subject}>
                      {subject}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              <FormControl fullWidth>
                <InputLabel>Class</InputLabel>
                <Select
                  value={editingAssignment?.classId || ''}
                  label="Class"
                  onChange={(e) => setEditingAssignment(prev => prev ? { ...prev, classId: e.target.value } : null)}
                >
                  {classes.map((cls) => (
                    <MenuItem key={cls.id} value={cls.id}>
                      {cls.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Box>
            <Box sx={{ display: 'flex', gap: 2 }}>
              <TextField
                fullWidth
                label="Due Date"
                type="date"
                value={editingAssignment?.dueDate || ''}
                onChange={(e) => setEditingAssignment(prev => prev ? { ...prev, dueDate: e.target.value } : null)}
                InputLabelProps={{ shrink: true }}
              />
              <TextField
                fullWidth
                label="Max Score"
                type="number"
                value={editingAssignment?.maxScore || ''}
                onChange={(e) => setEditingAssignment(prev => prev ? { ...prev, maxScore: Number(e.target.value) } : null)}
              />
            </Box>
            <FormControl fullWidth>
              <InputLabel>Status</InputLabel>
              <Select
                value={editingAssignment?.status || 'draft'}
                label="Status"
                onChange={(e) => setEditingAssignment(prev => prev ? { ...prev, status: e.target.value as 'active' | 'completed' | 'draft' } : null)}
              >
                <MenuItem value="draft">Draft</MenuItem>
                <MenuItem value="active">Active</MenuItem>
                <MenuItem value="completed">Completed</MenuItem>
              </Select>
            </FormControl>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDialogClose}>Cancel</Button>
          <Button
            variant="contained"
            startIcon={<Save />}
            onClick={() => handleSaveAssignment(editingAssignment || {})}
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

export default AssignmentManagement; 