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
  Email,
  Work,
  Star,
  PersonOff,
  UploadFile,
} from '@mui/icons-material';
import { toast } from 'react-hot-toast';
import type { Teacher } from '../../types';
import { UserRole } from '../../types';
import BulkUploadDialog, { type BulkColumn } from '../common/BulkUploadDialog';
import { makeInitials } from '../../utils/format';

const TEACHER_BULK_COLUMNS: BulkColumn[] = [
  { key: 'name', label: 'Name', required: true },
  { key: 'employeeId', label: 'Employee ID', required: true },
  { key: 'subject', label: 'Subject', required: true },
  { key: 'department', label: 'Department' },
  { key: 'contactNumber', label: 'Contact Number' },
  { key: 'email', label: 'Email', required: true, email: true },
];

const TEACHER_SAMPLE_ROWS: Record<string, string>[] = [
  { Name: 'Robert Lang', 'Employee ID': 'TCH1001', Subject: 'Mathematics', Department: 'Science', 'Contact Number': '+91 98201 70170', Email: 'robert.lang@example.com' },
  { Name: 'Aisha Khan', 'Employee ID': 'TCH1002', Subject: 'English Literature', Department: 'Humanities', 'Contact Number': '+91 99301 80171', Email: 'aisha.khan@example.com' },
];

type TeacherForm = {
  firstName: string;
  lastName: string;
  email: string;
  teacherId: string;
  subjects: string;
  classes: string;
  qualification: string;
  experience: string;
  isActive: boolean;
};

const subjects = ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English Literature', 'History', 'Geography', 'Computer Science'];
const experienceRanges = ['0-2 years', '3-5 years', '6-10 years', '10+ years'];

const emptyForm: TeacherForm = {
  firstName: '',
  lastName: '',
  email: '',
  teacherId: '',
  subjects: '',
  classes: '',
  qualification: '',
  experience: '',
  isActive: true,
};

const makeAvatar = (first: string, last: string) => makeInitials(first, last);

const splitList = (value: string) =>
  value
    .split(',')
    .map(v => v.trim())
    .filter(v => v.length > 0);

const TeacherList: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');
  const [selectedExperience, setSelectedExperience] = useState('');
  const [page, setPage] = useState(1);
  const [rowsPerPage] = useState(10);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedTeacher, setSelectedTeacher] = useState<Teacher | null>(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [dialogType, setDialogType] = useState<'view' | 'edit' | 'delete' | 'add'>('view');
  const [form, setForm] = useState<TeacherForm>(emptyForm);
  const [bulkOpen, setBulkOpen] = useState(false);

  const [teachers, setTeachers] = useState<Teacher[]>([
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
    {
      id: '4',
      email: 'robert.miller@school.com',
      firstName: 'Robert',
      lastName: 'Miller',
      role: UserRole.TEACHER,
      isActive: true,
      createdAt: '2023-06-12T10:00:00Z',
      teacherId: 'TCH004',
      subjects: ['Computer Science'],
      classes: ['Grade 11A', 'Grade 12A'],
      qualification: 'M.Tech. Computer Science',
      experience: 4,
      avatar: 'RM',
    },
    {
      id: '5',
      email: 'linda.garcia@school.com',
      firstName: 'Linda',
      lastName: 'Garcia',
      role: UserRole.TEACHER,
      isActive: false,
      createdAt: '2023-05-18T10:00:00Z',
      teacherId: 'TCH005',
      subjects: ['Geography'],
      classes: ['Grade 9B'],
      qualification: 'M.A. Geography',
      experience: 2,
      avatar: 'LG',
    },
    {
      id: '6',
      email: 'james.wilson@school.com',
      firstName: 'James',
      lastName: 'Wilson',
      role: UserRole.TEACHER,
      isActive: true,
      createdAt: '2023-04-22T10:00:00Z',
      teacherId: 'TCH006',
      subjects: ['Physics', 'Mathematics'],
      classes: ['Grade 12A'],
      qualification: 'Ph.D. Physics',
      experience: 15,
      avatar: 'JW',
    },
    {
      id: '7',
      email: 'patricia.moore@school.com',
      firstName: 'Patricia',
      lastName: 'Moore',
      role: UserRole.TEACHER,
      isActive: true,
      createdAt: '2023-03-30T10:00:00Z',
      teacherId: 'TCH007',
      subjects: ['Biology', 'Chemistry'],
      classes: ['Grade 10A', 'Grade 10B'],
      qualification: 'M.Sc. Biology',
      experience: 9,
      avatar: 'PM',
    },
    {
      id: '8',
      email: 'william.taylor@school.com',
      firstName: 'William',
      lastName: 'Taylor',
      role: UserRole.TEACHER,
      isActive: true,
      createdAt: '2023-02-14T10:00:00Z',
      teacherId: 'TCH008',
      subjects: ['History', 'Geography'],
      classes: ['Grade 11B'],
      qualification: 'M.A. History',
      experience: 1,
      avatar: 'WT',
    },
  ]);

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
    if (action === 'edit' && selectedTeacher) {
      setForm({
        firstName: selectedTeacher.firstName,
        lastName: selectedTeacher.lastName,
        email: selectedTeacher.email,
        teacherId: selectedTeacher.teacherId,
        subjects: selectedTeacher.subjects.join(', '),
        classes: selectedTeacher.classes.join(', '),
        qualification: selectedTeacher.qualification,
        experience: String(selectedTeacher.experience),
        isActive: selectedTeacher.isActive,
      });
    }
    setDialogType(action);
    setOpenDialog(true);
    handleMenuClose();
  };

  const handleAdd = () => {
    setSelectedTeacher(null);
    setForm(emptyForm);
    setDialogType('add');
    setOpenDialog(true);
  };

  const handleDialogClose = () => {
    setOpenDialog(false);
    setSelectedTeacher(null);
  };

  const setField = <K extends keyof TeacherForm>(key: K, value: TeacherForm[K]) => {
    setForm(prev => ({ ...prev, [key]: value }));
  };

  const isFormValid =
    form.firstName.trim() !== '' &&
    form.lastName.trim() !== '' &&
    form.email.trim() !== '' &&
    form.teacherId.trim() !== '' &&
    form.subjects.trim() !== '';

  const handleSave = () => {
    if (!isFormValid) return;
    const experienceNum = Number(form.experience) || 0;
    if (dialogType === 'add') {
      const newTeacher: Teacher = {
        id: Date.now().toString(),
        email: form.email,
        firstName: form.firstName,
        lastName: form.lastName,
        role: UserRole.TEACHER,
        isActive: form.isActive,
        createdAt: new Date().toISOString(),
        teacherId: form.teacherId,
        subjects: splitList(form.subjects),
        classes: splitList(form.classes),
        qualification: form.qualification,
        experience: experienceNum,
        avatar: makeAvatar(form.firstName, form.lastName),
      };
      setTeachers(prev => [newTeacher, ...prev]);
      toast.success('Teacher added');
    } else if (dialogType === 'edit' && selectedTeacher) {
      setTeachers(prev =>
        prev.map(t =>
          t.id === selectedTeacher.id
            ? {
                ...t,
                firstName: form.firstName,
                lastName: form.lastName,
                email: form.email,
                teacherId: form.teacherId,
                subjects: splitList(form.subjects),
                classes: splitList(form.classes),
                qualification: form.qualification,
                experience: experienceNum,
                isActive: form.isActive,
                avatar: makeAvatar(form.firstName, form.lastName),
              }
            : t
        )
      );
      toast.success('Teacher updated');
    }
    handleDialogClose();
  };

  const handleDelete = () => {
    if (selectedTeacher) {
      setTeachers(prev => prev.filter(t => t.id !== selectedTeacher.id));
      toast.success('Teacher removed');
    }
    handleDialogClose();
  };

  const handleBulkImport = (imported: Record<string, string>[]) => {
    const mapped: Teacher[] = imported.map((r, i) => {
      const [firstName, ...rest] = (r.name || '').split(' ');
      const lastName = rest.join(' ');
      return {
        id: `${Date.now()}-${i}`,
        email: r.email,
        firstName: firstName || r.name,
        lastName,
        role: UserRole.TEACHER,
        isActive: true,
        createdAt: new Date().toISOString(),
        teacherId: r.employeeId,
        subjects: r.subject ? splitList(r.subject) : [],
        classes: [],
        qualification: r.department || '',
        experience: 0,
        avatar: makeAvatar(firstName || r.name, lastName),
      };
    });
    setTeachers(prev => [...mapped, ...prev]);
  };

  const getStatusColor = (isActive: boolean) => {
    return isActive ? 'success' : 'error';
  };

  const getExperienceColor = (experience: number) => {
    if (experience >= 10) return 'success';
    if (experience >= 5) return 'warning';
    return 'info';
  };

  const renderForm = () => (
    <Box sx={{ mt: 1, display: 'flex', flexWrap: 'wrap', gap: 2 }}>
      <Box sx={{ flex: '1 1 240px', minWidth: 0 }}>
        <TextField
          label="First Name"
          fullWidth
          required
          value={form.firstName}
          onChange={(e) => setField('firstName', e.target.value)}
          error={form.firstName.trim() === ''}
          helperText={form.firstName.trim() === '' ? 'Required' : ' '}
        />
      </Box>
      <Box sx={{ flex: '1 1 240px', minWidth: 0 }}>
        <TextField
          label="Last Name"
          fullWidth
          required
          value={form.lastName}
          onChange={(e) => setField('lastName', e.target.value)}
          error={form.lastName.trim() === ''}
          helperText={form.lastName.trim() === '' ? 'Required' : ' '}
        />
      </Box>
      <Box sx={{ flex: '1 1 240px', minWidth: 0 }}>
        <TextField
          label="Email"
          fullWidth
          required
          value={form.email}
          onChange={(e) => setField('email', e.target.value)}
          error={form.email.trim() === ''}
          helperText={form.email.trim() === '' ? 'Required' : ' '}
        />
      </Box>
      <Box sx={{ flex: '1 1 240px', minWidth: 0 }}>
        <TextField
          label="Teacher ID"
          fullWidth
          required
          value={form.teacherId}
          onChange={(e) => setField('teacherId', e.target.value)}
          error={form.teacherId.trim() === ''}
          helperText={form.teacherId.trim() === '' ? 'Required' : ' '}
        />
      </Box>
      <Box sx={{ flex: '1 1 100%', minWidth: 0 }}>
        <TextField
          label="Subjects (comma-separated)"
          fullWidth
          required
          value={form.subjects}
          onChange={(e) => setField('subjects', e.target.value)}
          error={form.subjects.trim() === ''}
          helperText={form.subjects.trim() === '' ? 'Required' : 'e.g. Mathematics, Physics'}
        />
      </Box>
      <Box sx={{ flex: '1 1 100%', minWidth: 0 }}>
        <TextField
          label="Classes (comma-separated)"
          fullWidth
          value={form.classes}
          onChange={(e) => setField('classes', e.target.value)}
          helperText="e.g. Grade 10A, Grade 11B"
        />
      </Box>
      <Box sx={{ flex: '1 1 240px', minWidth: 0 }}>
        <TextField
          label="Qualification"
          fullWidth
          value={form.qualification}
          onChange={(e) => setField('qualification', e.target.value)}
        />
      </Box>
      <Box sx={{ flex: '1 1 240px', minWidth: 0 }}>
        <TextField
          label="Experience (years)"
          type="number"
          fullWidth
          value={form.experience}
          onChange={(e) => setField('experience', e.target.value)}
          inputProps={{ min: 0 }}
        />
      </Box>
      <Box sx={{ flex: '1 1 240px', minWidth: 0 }}>
        <FormControl fullWidth>
          <InputLabel>Status</InputLabel>
          <Select
            value={form.isActive ? 'active' : 'inactive'}
            label="Status"
            onChange={(e) => setField('isActive', e.target.value === 'active')}
          >
            <MenuItem value="active">Active</MenuItem>
            <MenuItem value="inactive">Inactive</MenuItem>
          </Select>
        </FormControl>
      </Box>
    </Box>
  );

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
            <Box sx={{ flex: '1 1 150px', minWidth: 0, display: 'flex', gap: 1 }}>
              <Button
                variant="outlined"
                fullWidth
                startIcon={<UploadFile />}
                sx={{ py: 1.5 }}
                onClick={() => setBulkOpen(true)}
              >
                Bulk Upload
              </Button>
              <Button
                variant="contained"
                fullWidth
                startIcon={<Add />}
                sx={{ py: 1.5 }}
                onClick={handleAdd}
              >
                Add Teacher
              </Button>
            </Box>
          </Box>
        </CardContent>
      </Card>

      <BulkUploadDialog
        open={bulkOpen}
        onClose={() => setBulkOpen(false)}
        title="Teachers"
        columns={TEACHER_BULK_COLUMNS}
        keyField="employeeId"
        existingKeys={new Set(teachers.map((t) => t.teacherId.toLowerCase()))}
        sampleRows={TEACHER_SAMPLE_ROWS}
        onImport={handleBulkImport}
      />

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
              {paginatedTeachers.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7}>
                    <Box
                      sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        py: 6,
                        color: 'text.secondary',
                      }}
                    >
                      <PersonOff sx={{ fontSize: 48, mb: 1, opacity: 0.5 }} />
                      <Typography variant="h6">No teachers found</Typography>
                      <Typography variant="body2">
                        Try adjusting your search or filters, or add a new teacher.
                      </Typography>
                    </Box>
                  </TableCell>
                </TableRow>
              ) : (
                paginatedTeachers.map((teacher) => (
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
                        aria-label={`Actions for ${teacher.firstName} ${teacher.lastName}`}
                      >
                        <MoreVert />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>

      {/* Pagination */}
      {filteredTeachers.length > 0 && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
          <Pagination
            count={Math.ceil(filteredTeachers.length / rowsPerPage)}
            page={page}
            onChange={(_e, value) => setPage(value)}
            color="primary"
          />
        </Box>
      )}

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

      {/* Teacher Dialog */}
      <Dialog open={openDialog} onClose={handleDialogClose} maxWidth="md" fullWidth>
        <DialogTitle>
          {dialogType === 'view' && 'Teacher Details'}
          {dialogType === 'edit' && 'Edit Teacher'}
          {dialogType === 'add' && 'Add Teacher'}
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
          {(dialogType === 'edit' || dialogType === 'add') && renderForm()}
          {dialogType === 'delete' && selectedTeacher && (
            <Alert severity="warning" sx={{ mt: 2 }}>
              Are you sure you want to delete {selectedTeacher.firstName} {selectedTeacher.lastName}?
              This action cannot be undone.
            </Alert>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDialogClose}>Cancel</Button>
          {(dialogType === 'edit' || dialogType === 'add') && (
            <Button variant="contained" onClick={handleSave} disabled={!isFormValid}>
              {dialogType === 'add' ? 'Add Teacher' : 'Save Changes'}
            </Button>
          )}
          {dialogType === 'delete' && (
            <Button variant="contained" color="error" onClick={handleDelete}>Delete</Button>
          )}
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default TeacherList;
