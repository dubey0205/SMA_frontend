import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Avatar,
  Button,
  Chip,
  TextField,
  InputAdornment,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Menu,
  MenuItem,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  Pagination,
  Alert,
} from '@mui/material';
import {
  Search,
  Add,
  MoreVert,
  Edit,
  Delete,
  Visibility,
  School,
  Person,
  Email,
  Phone,
  Work,
  Star,
} from '@mui/icons-material';
import type { Teacher } from '../../types';
import { UserRole } from '../../types';

const TeacherList: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');
  const [selectedExperience, setSelectedExperience] = useState('');
  const [page, setPage] = useState(1);
  const [rowsPerPage] = useState(10);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedTeacher, setSelectedTeacher] = useState<Teacher | null>(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [dialogType, setDialogType] = useState<'view' | 'edit' | 'delete'>('view');

  // Mock data
  const teachers: Teacher[] = [
    {
      id: '1',
      email: 'sarah.johnson@school.com',
      firstName: 'Sarah',
      lastName: 'Johnson',
      role: UserRole.TEACHER,
      isActive: true,
      createdAt: '2023-08-15T10:00:00Z',
      teacherId: 'TCH001',
      subjects: ['Mathematics', 'Physics'],
      classes: ['Grade 10A', 'Grade 11B'],
      qualification: 'M.Sc. Mathematics',
      experience: 8,
      avatar: 'SJ',
    },
    {
      id: '2',
      email: 'michael.brown@school.com',
      firstName: 'Michael',
      lastName: 'Brown',
      role: UserRole.TEACHER,
      isActive: true,
      createdAt: '2023-09-10T10:00:00Z',
      teacherId: 'TCH002',
      subjects: ['Chemistry', 'Biology'],
      classes: ['Grade 9A', 'Grade 10B'],
      qualification: 'Ph.D. Chemistry',
      experience: 12,
      avatar: 'MB',
    },
    {
      id: '3',
      email: 'emma.davis@school.com',
      firstName: 'Emma',
      lastName: 'Davis',
      role: UserRole.TEACHER,
      isActive: true,
      createdAt: '2023-07-20T10:00:00Z',
      teacherId: 'TCH003',
      subjects: ['English Literature', 'History'],
      classes: ['Grade 11A', 'Grade 12B'],
      qualification: 'M.A. English Literature',
      experience: 6,
      avatar: 'ED',
    },
  ];

  const subjects = ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English Literature', 'History', 'Geography', 'Computer Science'];
  const experienceRanges = ['0-2 years', '3-5 years', '6-10 years', '10+ years'];

  const filteredTeachers = teachers.filter(teacher => {
    const matchesSearch = 
      teacher.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      teacher.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      teacher.teacherId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      teacher.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesSubject = !selectedSubject || teacher.subjects.includes(selectedSubject);
    const matchesExperience = !selectedExperience || 
      (selectedExperience === '0-2 years' && teacher.experience <= 2) ||
      (selectedExperience === '3-5 years' && teacher.experience >= 3 && teacher.experience <= 5) ||
      (selectedExperience === '6-10 years' && teacher.experience >= 6 && teacher.experience <= 10) ||
      (selectedExperience === '10+ years' && teacher.experience > 10);
    
    return matchesSearch && matchesSubject && matchesExperience;
  });

  const paginatedTeachers = filteredTeachers.slice(
    (page - 1) * rowsPerPage,
    page * rowsPerPage
  );

  const handleMenuClick = (event: React.MouseEvent<HTMLElement>, teacher: Teacher) => {
    setAnchorEl(event.currentTarget);
    setSelectedTeacher(teacher);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleAction = (action: 'view' | 'edit' | 'delete') => {
    setDialogType(action);
    setOpenDialog(true);
    handleMenuClose();
  };

  const handleDialogClose = () => {
    setOpenDialog(false);
    setSelectedTeacher(null);
  };

  const getStatusColor = (isActive: boolean) => {
    return isActive ? 'success' : 'error';
  };

  const getExperienceColor = (experience: number) => {
    if (experience >= 10) return 'success';
    if (experience >= 5) return 'warning';
    return 'info';
  };

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
          Teacher Management
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Manage and view all teachers in the school.
        </Typography>
      </Box>

      {/* Filters and Search */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, alignItems: 'center' }}>
            <Box sx={{ flex: '1 1 300px', minWidth: 0 }}>
              <TextField
                fullWidth
                placeholder="Search teachers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search />
                    </InputAdornment>
                  ),
                }}
              />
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
                <InputLabel>Experience</InputLabel>
                <Select
                  value={selectedExperience}
                  label="Experience"
                  onChange={(e) => setSelectedExperience(e.target.value)}
                >
                  <MenuItem value="">All Experience</MenuItem>
                  {experienceRanges.map((range) => (
                    <MenuItem key={range} value={range}>
                      {range}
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
                sx={{ py: 1.5 }}
              >
                Add Teacher
              </Button>
            </Box>
          </Box>
        </CardContent>
      </Card>

      {/* Results Summary */}
      <Box sx={{ mb: 2 }}>
        <Typography variant="body2" color="text.secondary">
          Showing {filteredTeachers.length} of {teachers.length} teachers
        </Typography>
      </Box>

      {/* Teachers Table */}
      <Card>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Teacher</TableCell>
                <TableCell>Teacher ID</TableCell>
                <TableCell>Subjects</TableCell>
                <TableCell>Classes</TableCell>
                <TableCell>Experience</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {paginatedTeachers.map((teacher) => (
                <TableRow key={teacher.id} hover>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Avatar sx={{ mr: 2, bgcolor: 'primary.main' }}>
                        {teacher.avatar}
                      </Avatar>
                      <Box>
                        <Typography variant="subtitle2" fontWeight="bold">
                          {teacher.firstName} {teacher.lastName}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {teacher.email}
                        </Typography>
                      </Box>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" fontWeight="bold">
                      {teacher.teacherId}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                      {teacher.subjects.map((subject) => (
                        <Chip
                          key={subject}
                          label={subject}
                          size="small"
                          color="primary"
                          variant="outlined"
                        />
                      ))}
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                      {teacher.classes.map((cls) => (
                        <Chip
                          key={cls}
                          label={cls}
                          size="small"
                          color="secondary"
                          variant="outlined"
                        />
                      ))}
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={`${teacher.experience} years`}
                      size="small"
                      color={getExperienceColor(teacher.experience)}
                      icon={<Star />}
                    />
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={teacher.isActive ? 'Active' : 'Inactive'}
                      size="small"
                      color={getStatusColor(teacher.isActive)}
                    />
                  </TableCell>
                  <TableCell>
                    <IconButton
                      onClick={(e) => handleMenuClick(e, teacher)}
                      size="small"
                    >
                      <MoreVert />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>

      {/* Pagination */}
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
        <Pagination
          count={Math.ceil(filteredTeachers.length / rowsPerPage)}
          page={page}
          onChange={(e, value) => setPage(value)}
          color="primary"
        />
      </Box>

      {/* Action Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={() => handleAction('view')}>
          <Visibility sx={{ mr: 1 }} />
          View Details
        </MenuItem>
        <MenuItem onClick={() => handleAction('edit')}>
          <Edit sx={{ mr: 1 }} />
          Edit Teacher
        </MenuItem>
        <MenuItem onClick={() => handleAction('delete')} sx={{ color: 'error.main' }}>
          <Delete sx={{ mr: 1 }} />
          Delete Teacher
        </MenuItem>
      </Menu>

      {/* Teacher Details Dialog */}
      <Dialog open={openDialog} onClose={handleDialogClose} maxWidth="md" fullWidth>
        <DialogTitle>
          {dialogType === 'view' && 'Teacher Details'}
          {dialogType === 'edit' && 'Edit Teacher'}
          {dialogType === 'delete' && 'Delete Teacher'}
        </DialogTitle>
        <DialogContent>
          {dialogType === 'view' && selectedTeacher && (
            <Box sx={{ mt: 2 }}>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
                <Box sx={{ flex: '1 1 400px', minWidth: 0 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Avatar sx={{ width: 80, height: 80, mr: 2, bgcolor: 'primary.main' }}>
                      {selectedTeacher.avatar}
                    </Avatar>
                    <Box>
                      <Typography variant="h6" fontWeight="bold">
                        {selectedTeacher.firstName} {selectedTeacher.lastName}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Teacher ID: {selectedTeacher.teacherId}
                      </Typography>
                    </Box>
                  </Box>
                </Box>
                <Box sx={{ flex: '1 1 400px', minWidth: 0 }}>
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
                      Professional Information
                    </Typography>
                    <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      <Work sx={{ fontSize: 16, mr: 1 }} />
                      {selectedTeacher.qualification}
                    </Typography>
                    <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center' }}>
                      <Star sx={{ fontSize: 16, mr: 1 }} />
                      {selectedTeacher.experience} years of experience
                    </Typography>
                  </Box>
                </Box>
                <Box sx={{ flex: '1 1 100%', minWidth: 0 }}>
                  <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
                    Contact Information
                  </Typography>
                  <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <Email sx={{ fontSize: 16, mr: 1 }} />
                    {selectedTeacher.email}
                  </Typography>
                </Box>
                <Box sx={{ flex: '1 1 100%', minWidth: 0 }}>
                  <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
                    Subjects Taught
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
                    {selectedTeacher.subjects.map((subject) => (
                      <Chip
                        key={subject}
                        label={subject}
                        size="small"
                        color="primary"
                        variant="outlined"
                      />
                    ))}
                  </Box>
                </Box>
                <Box sx={{ flex: '1 1 100%', minWidth: 0 }}>
                  <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
                    Classes Assigned
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                    {selectedTeacher.classes.map((cls) => (
                      <Chip
                        key={cls}
                        label={cls}
                        size="small"
                        color="secondary"
                        variant="outlined"
                      />
                    ))}
                  </Box>
                </Box>
              </Box>
            </Box>
          )}
          {dialogType === 'delete' && selectedTeacher && (
            <Alert severity="warning" sx={{ mt: 2 }}>
              Are you sure you want to delete {selectedTeacher.firstName} {selectedTeacher.lastName}? 
              This action cannot be undone.
            </Alert>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDialogClose}>Cancel</Button>
          {dialogType === 'edit' && (
            <Button variant="contained">Save Changes</Button>
          )}
          {dialogType === 'delete' && (
            <Button variant="contained" color="error">Delete</Button>
          )}
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default TeacherList; 