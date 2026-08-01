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
  Alert,
  Snackbar,
} from '@mui/material';
import {
  Add,
  Edit,
  Delete,
  Save,
  Assignment,
  Upload,
  Visibility,
} from '@mui/icons-material';
import { useAuth } from '../../contexts/AuthContext';
import { UserRole } from '../../types';
import { BRAND } from '../../config/brandColors';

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
  const { user } = useAuth();
  const [selectedClass, setSelectedClass] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const [openUploadDialog, setOpenUploadDialog] = useState(false);
  const [selectedAssignment, setSelectedAssignment] = useState<Assignment | null>(null);
  const [editingAssignment, setEditingAssignment] = useState<Assignment | null>(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' });

  // Check if current user is a student
  const isStudent = user?.role === UserRole.STUDENT;
  // The seeded demo student belongs to Grade 10A.
  const studentClassName = 'Grade 10A';

  // Mock data
  const classes = [
    { id: '1', name: 'Grade 10A', subject: 'Mathematics' },
    { id: '2', name: 'Grade 9B', subject: 'Physics' },
    { id: '3', name: 'Grade 11C', subject: 'Chemistry' },
  ];

  const subjects = ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'History', 'English'];

  const initialAssignments: Assignment[] = [
    {
      id: '1',
      title: 'Algebra Quiz',
      description: 'Complete the algebra problems covering linear equations and inequalities.',
      subject: 'Mathematics',
      classId: '1',
      className: 'Grade 10A',
      dueDate: '2026-08-15',
      maxScore: 100,
      totalStudents: 32,
      submittedCount: 28,
      status: 'active',
      createdAt: '2026-07-15',
    },
    {
      id: '2',
      title: 'Physics Lab Report',
      description: 'Write a lab report on the experiment conducted in class.',
      subject: 'Physics',
      classId: '2',
      className: 'Grade 9B',
      dueDate: '2026-08-20',
      maxScore: 50,
      totalStudents: 28,
      submittedCount: 15,
      status: 'active',
      createdAt: '2026-07-20',
    },
    {
      id: '3',
      title: 'Chemistry Final Exam',
      description: 'Comprehensive exam covering all topics studied this semester.',
      subject: 'Chemistry',
      classId: '3',
      className: 'Grade 11C',
      dueDate: '2026-07-24',
      maxScore: 100,
      totalStudents: 25,
      submittedCount: 25,
      status: 'completed',
      createdAt: '2026-07-08',
    },
    // Aanya Student's assignments
    {
      id: '4',
      title: 'Mathematics Assignment',
      description: 'Complete exercises 1-20 from Chapter 5 on quadratic equations.',
      subject: 'Mathematics',
      classId: '1',
      className: 'Grade 10A',
      dueDate: '2026-08-18',
      maxScore: 50,
      totalStudents: 1,
      submittedCount: 0,
      status: 'active',
      createdAt: '2026-07-25',
    },
    {
      id: '5',
      title: 'English Essay',
      description: 'Write a 1000-word essay on Shakespeare\'s influence on modern literature.',
      subject: 'English',
      classId: '1',
      className: 'Grade 10A',
      dueDate: '2026-07-26',
      maxScore: 75,
      totalStudents: 1,
      submittedCount: 1,
      status: 'completed',
      createdAt: '2026-07-14',
    },
    {
      id: '6',
      title: 'Science Project',
      description: 'Create a presentation on renewable energy sources.',
      subject: 'Physics',
      classId: '1',
      className: 'Grade 10A',
      dueDate: '2026-08-25',
      maxScore: 100,
      totalStudents: 1,
      submittedCount: 0,
      status: 'active',
      createdAt: '2026-07-28',
    },
  ];

  const [assignmentsData, setAssignmentsData] = useState<Assignment[]>(initialAssignments);

  const filteredAssignments = assignmentsData.filter(assignment => {
    // Students only see assignments for their own class.
    if (isStudent && assignment.className !== studentClassName) {
      return false;
    }

    const matchesClass = !selectedClass || assignment.classId === selectedClass;
    const matchesSubject = !selectedSubject || assignment.subject === selectedSubject;
    const matchesStatus = !selectedStatus || assignment.status === selectedStatus;
    return matchesClass && matchesSubject && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return BRAND.blue;
      case 'completed':
        return BRAND.green;
      case 'draft':
        return BRAND.grey;
      default:
        return BRAND.grey;
    }
  };

  const getSubmissionRate = (submitted: number, total: number) => {
    return Math.round((submitted / total) * 100);
  };

  const handleAddAssignment = () => {
    // Seed an empty, editable draft (id === '' marks it as "new") so the
    // create-dialog fields are usable — binding to null made them no-ops.
    setEditingAssignment({
      id: '',
      title: '',
      description: '',
      subject: '',
      classId: '',
      className: '',
      dueDate: '',
      maxScore: 100,
      totalStudents: 0,
      submittedCount: 0,
      status: 'draft',
      createdAt: new Date().toISOString(),
    });
    setOpenDialog(true);
  };

  const handleEditAssignment = (assignment: Assignment) => {
    setEditingAssignment({ ...assignment });
    setOpenDialog(true);
  };

  const handleDeleteAssignment = (assignmentId: string) => {
    // Simulate deleting assignment
    setAssignmentsData(prev => prev.filter(assignment => assignment.id !== assignmentId));
    setSnackbar({ open: true, message: 'Assignment deleted successfully', severity: 'success' });
  };

  const handleSaveAssignment = (assignmentData: Partial<Assignment>) => {
    if (!assignmentData.title?.trim() || !assignmentData.classId) {
      setSnackbar({ open: true, message: 'Please enter a title and select a class.', severity: 'error' });
      return;
    }
    const className = classes.find(c => c.id === assignmentData.classId)?.name || assignmentData.className || '';
    // An existing id that's present in the list means update; otherwise create.
    const isExisting = !!assignmentData.id && assignmentsData.some(a => a.id === assignmentData.id);
    if (isExisting) {
      setAssignmentsData(prev =>
        prev.map(assignment =>
          assignment.id === assignmentData.id
            ? { ...assignment, ...assignmentData, className }
            : assignment
        )
      );
    } else {
      const newAssignment: Assignment = {
        id: Date.now().toString(),
        title: assignmentData.title || '',
        description: assignmentData.description || '',
        subject: assignmentData.subject || '',
        classId: assignmentData.classId || '',
        className,
        dueDate: assignmentData.dueDate || '',
        maxScore: assignmentData.maxScore || 0,
        totalStudents: assignmentData.totalStudents || 0,
        submittedCount: 0,
        status: assignmentData.status || 'draft',
        createdAt: new Date().toISOString(),
      };
      setAssignmentsData(prev => [newAssignment, ...prev]);
    }
    setSnackbar({ open: true, message: 'Assignment saved successfully', severity: 'success' });
    setOpenDialog(false);
    setEditingAssignment(null);
  };

  const handleDialogClose = () => {
    setOpenDialog(false);
    setEditingAssignment(null);
  };

  const handleUploadAssignment = (assignment: Assignment) => {
    setSelectedAssignment(assignment);
    setOpenUploadDialog(true);
  };

  const handleUploadDialogClose = () => {
    setOpenUploadDialog(false);
    setSelectedAssignment(null);
  };

  const handleFileUpload = () => {
    // Simulate file upload and update assignment status
    if (selectedAssignment) {
      // Update the assignment to show as submitted
      setAssignmentsData(prev => 
        prev.map(assignment => 
          assignment.id === selectedAssignment.id 
            ? { ...assignment, submittedCount: 1 }
            : assignment
        )
      );
      setSnackbar({ open: true, message: 'Assignment uploaded successfully!', severity: 'success' });
    }
    setOpenUploadDialog(false);
    setSelectedAssignment(null);
  };

  const handleDeleteSubmission = (assignmentId: string) => {
    // Simulate deleting submission
    setAssignmentsData(prev => 
      prev.map(assignment => 
        assignment.id === assignmentId 
          ? { ...assignment, submittedCount: 0 }
          : assignment
      )
    );
    setSnackbar({ open: true, message: 'Submission deleted successfully!', severity: 'success' });
  };

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
          {isStudent ? 'My Assignments' : 'Assignment Management'}
        </Typography>
        <Typography variant="body1" color="text.secondary">
          {isStudent 
            ? 'View and submit your assignments for all subjects.'
            : 'Create and manage assignments for your classes.'
          }
        </Typography>
      </Box>

      {/* Filters - Only for teachers/admins */}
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
                  <InputLabel>Status</InputLabel>
                  <Select
                    value={selectedStatus}
                    label="Status"
                    onChange={(e) => setSelectedStatus(e.target.value)}
                  >
                    <MenuItem value="">All Status</MenuItem>
                    <MenuItem value="active">Active</MenuItem>
                    <MenuItem value="completed">Completed</MenuItem>
                  </Select>
                </FormControl>
              </Box>
            </Box>
          </CardContent>
        </Card>
      )}

      {/* Assignments Table */}
      <Card>
        <CardContent>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Title</TableCell>
                  <TableCell>Subject</TableCell>
                  {!isStudent && <TableCell>Class</TableCell>}
                  <TableCell>Due Date</TableCell>
                  <TableCell>Max Score</TableCell>
                  {!isStudent && <TableCell>Submissions</TableCell>}
                  {isStudent && <TableCell>My Status</TableCell>}
                  {!isStudent && <TableCell>Status</TableCell>}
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
                    {!isStudent && (
                      <TableCell>
                        <Typography variant="body2">{assignment.className}</Typography>
                      </TableCell>
                    )}
                    <TableCell>
                      <Typography variant="body2">{assignment.dueDate}</Typography>
                    </TableCell>
                    <TableCell>
                      <Typography variant="body2">{assignment.maxScore}</Typography>
                    </TableCell>
                    {!isStudent && (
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
                    )}
                    {isStudent && (
                      <TableCell>
                        <Chip
                          label={assignment.submittedCount > 0 ? 'Submitted' : 'Not Submitted'}
                          size="small"
                          sx={{
                            bgcolor: assignment.submittedCount > 0 ? BRAND.green : BRAND.amber,
                            color: 'white',
                            fontWeight: 'bold',
                          }}
                        />
                      </TableCell>
                    )}
                    {!isStudent && (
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
                    )}
                    <TableCell>
                      <Box sx={{ display: 'flex', gap: 1 }}>
                        {!isStudent ? (
                          // Teacher actions
                          <>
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
                          </>
                        ) : (
                          // Student actions
                          <>
                            {assignment.submittedCount > 0 ? (
                              // Submitted assignment - show delete and view
                              <>
                                <IconButton
                                  size="small"
                                  color="error"
                                  title="Delete Submission"
                                  onClick={() => handleDeleteSubmission(assignment.id)}
                                >
                                  <Delete />
                                </IconButton>
                                <IconButton
                                  size="small"
                                  color="success"
                                  title="View Submission"
                                >
                                  <Visibility />
                                </IconButton>
                              </>
                            ) : (
                              // Not submitted - show upload and view
                              <>
                                <IconButton
                                  size="small"
                                  color="primary"
                                  title="Upload Assignment"
                                  onClick={() => handleUploadAssignment(assignment)}
                                >
                                  <Upload />
                                </IconButton>
                                <IconButton
                                  size="small"
                                  color="info"
                                  title="View Details"
                                >
                                  <Visibility />
                                </IconButton>
                              </>
                            )}
                          </>
                        )}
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
          {editingAssignment?.id ? 'Edit Assignment' : 'Create New Assignment'}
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

      {/* Upload Assignment Dialog */}
      <Dialog open={openUploadDialog} onClose={handleUploadDialogClose} maxWidth="sm" fullWidth>
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Upload sx={{ color: BRAND.navy }} />
            <Typography variant="h6" sx={{ color: BRAND.navy }}>
              Upload Assignment
            </Typography>
          </Box>
        </DialogTitle>
        <DialogContent>
          {selectedAssignment && (
            <Box sx={{ mt: 2 }}>
              <Typography variant="h6" gutterBottom>
                {selectedAssignment.title}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                {selectedAssignment.description}
              </Typography>
              
              <Box sx={{ mb: 3 }}>
                <Typography variant="body2" fontWeight="bold" gutterBottom>
                  Assignment Details:
                </Typography>
                <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2, mb: 3 }}>
                  <Box>
                    <Typography variant="caption" color="text.secondary">Subject</Typography>
                    <Typography variant="body2">{selectedAssignment.subject}</Typography>
                  </Box>
                  <Box>
                    <Typography variant="caption" color="text.secondary">Due Date</Typography>
                    <Typography variant="body2">{selectedAssignment.dueDate}</Typography>
                  </Box>
                  <Box>
                    <Typography variant="caption" color="text.secondary">Max Score</Typography>
                    <Typography variant="body2">{selectedAssignment.maxScore} points</Typography>
                  </Box>
                  <Box>
                    <Typography variant="caption" color="text.secondary">Status</Typography>
                    <Typography variant="body2">
                      {selectedAssignment.submittedCount > 0 ? 'Submitted' : 'Not Submitted'}
                    </Typography>
                  </Box>
                </Box>
              </Box>

              <Box sx={{ mb: 3 }}>
                <Typography variant="body2" fontWeight="bold" gutterBottom>
                  Upload Your Work:
                </Typography>
                <Box sx={{ 
                  border: '2px dashed #d1d5db', 
                  borderRadius: 2, 
                  p: 3, 
                  textAlign: 'center',
                  bgcolor: '#f9fafb',
                  cursor: 'pointer',
                  '&:hover': { 
                    borderColor: '#004170', 
                    bgcolor: '#f0f9ff' 
                  }
                }}>
                  <Upload sx={{ fontSize: 48, color: '#6b7280', mb: 2 }} />
                  <Typography variant="body1" gutterBottom>
                    Click to upload or drag and drop
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    PDF, DOC, DOCX, or ZIP files (Max 10MB)
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ mb: 2 }}>
                <Typography variant="body2" fontWeight="bold" gutterBottom>
                  Additional Comments (Optional):
                </Typography>
                <TextField
                  fullWidth
                  multiline
                  rows={3}
                  placeholder="Add any comments or notes about your submission..."
                  variant="outlined"
                />
              </Box>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleUploadDialogClose}>Cancel</Button>
          <Button
            variant="contained"
            startIcon={<Upload />}
            onClick={handleFileUpload}
            sx={{ bgcolor: '#004170', '&:hover': { bgcolor: '#002E4D' } }}
          >
            Upload Assignment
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