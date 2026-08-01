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
  LocationOn,
  PersonOff,
  UploadFile,
} from '@mui/icons-material';
import { toast } from 'react-hot-toast';
import type { Student } from '../../types';
import { UserRole } from '../../types';
import BulkUploadDialog, { type BulkColumn } from '../common/BulkUploadDialog';
import { makeInitials } from '../../utils/format';

const STUDENT_BULK_COLUMNS: BulkColumn[] = [
  { key: 'name', label: 'Name', required: true },
  { key: 'admissionNumber', label: 'Admission Number', required: true },
  { key: 'rollNumber', label: 'Roll Number' },
  { key: 'class', label: 'Class', required: true },
  { key: 'section', label: 'Section', required: true },
  { key: 'parentDetails', label: 'Parent Details' },
  { key: 'contactNumber', label: 'Contact Number' },
  { key: 'email', label: 'Email', required: true, email: true },
];

const STUDENT_SAMPLE_ROWS: Record<string, string>[] = [
  { Name: 'Aarav Patel', 'Admission Number': 'STU1001', 'Roll Number': '24', Class: 'Grade 10', Section: 'A', 'Parent Details': 'Riya Deshmukh', 'Contact Number': '+91 98212 30190', Email: 'john.carter@example.com' },
  { Name: 'Priya Nair', 'Admission Number': 'STU1002', 'Roll Number': '25', Class: 'Grade 9', Section: 'B', 'Parent Details': 'Anil Nair', 'Contact Number': '+91 99876 50191', Email: 'priya.nair@example.com' },
];

type StudentForm = {
  firstName: string;
  lastName: string;
  email: string;
  studentId: string;
  grade: string;
  section: string;
  isActive: boolean;
  emergencyContact: string;
  address: string;
  dateOfBirth: string;
};

const grades = ['Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'];
const sections = ['A', 'B', 'C', 'D'];

const emptyForm: StudentForm = {
  firstName: '',
  lastName: '',
  email: '',
  studentId: '',
  grade: 'Grade 9',
  section: 'A',
  isActive: true,
  emergencyContact: '',
  address: '',
  dateOfBirth: '',
};

const makeAvatar = (first: string, last: string) => makeInitials(first, last);

const StudentList: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGrade, setSelectedGrade] = useState('');
  const [selectedSection, setSelectedSection] = useState('');
  const [page, setPage] = useState(1);
  const [rowsPerPage] = useState(10);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [dialogType, setDialogType] = useState<'view' | 'edit' | 'delete' | 'add'>('view');
  const [form, setForm] = useState<StudentForm>(emptyForm);
  const [bulkOpen, setBulkOpen] = useState(false);

  const [students, setStudents] = useState<Student[]>([
    {
      id: '1',
      email: 'aanya.sharma@school.com',
      firstName: 'Aanya',
      lastName: 'Sharma',
      role: UserRole.STUDENT,
      isActive: true,
      createdAt: '2026-07-15T10:00:00Z',
      studentId: 'STU001',
      grade: 'Grade 10',
      section: 'A',
      parentId: 'PAR001',
      dateOfBirth: '2008-05-15',
      address: '123 Main St, City',
      emergencyContact: '+91 98765 43210',
      avatar: 'AS',
    },
    {
      id: '2',
      email: 'rohit.verma@school.com',
      firstName: 'Arjun',
      lastName: 'Verma',
      role: UserRole.STUDENT,
      isActive: true,
      createdAt: '2026-07-10T10:00:00Z',
      studentId: 'STU002',
      grade: 'Grade 9',
      section: 'B',
      parentId: 'PAR002',
      dateOfBirth: '2009-03-22',
      address: '456 Oak Ave, Town',
      emergencyContact: '+91 98341 56456',
      avatar: 'AV',
    },
    {
      id: '3',
      email: 'priya.reddy@school.com',
      firstName: 'Priya',
      lastName: 'Reddy',
      role: UserRole.STUDENT,
      isActive: true,
      createdAt: '2026-07-20T10:00:00Z',
      studentId: 'STU003',
      grade: 'Grade 11',
      section: 'A',
      parentId: 'PAR003',
      dateOfBirth: '2007-08-10',
      address: '789 Pine Rd, Village',
      emergencyContact: '+91 97412 30789',
      avatar: 'PR',
    },
    {
      id: '4',
      email: 'reyansh.verma@school.com',
      firstName: 'Vikram',
      lastName: 'Pillai',
      role: UserRole.STUDENT,
      isActive: true,
      createdAt: '2026-07-01T10:00:00Z',
      studentId: 'STU004',
      grade: 'Grade 12',
      section: 'C',
      parentId: 'PAR004',
      dateOfBirth: '2006-11-30',
      address: '12 Cedar Blvd, City',
      emergencyContact: '+91 90080 10145',
      avatar: 'VP',
    },
    {
      id: '5',
      email: 'riya.shah@school.com',
      firstName: 'Riya',
      lastName: 'Shah',
      role: UserRole.STUDENT,
      isActive: false,
      createdAt: '2026-07-05T10:00:00Z',
      studentId: 'STU005',
      grade: 'Grade 10',
      section: 'B',
      parentId: 'PAR005',
      dateOfBirth: '2008-02-18',
      address: '34 Birch Ln, Town',
      emergencyContact: '+91 96543 20167',
      avatar: 'RS',
    },
    {
      id: '6',
      email: 'imran.deshmukh@school.com',
      firstName: 'Imran',
      lastName: 'Deshmukh',
      role: UserRole.STUDENT,
      isActive: true,
      createdAt: '2026-07-10T10:00:00Z',
      studentId: 'STU006',
      grade: 'Grade 9',
      section: 'A',
      parentId: 'PAR006',
      dateOfBirth: '2009-07-09',
      address: '56 Elm St, Village',
      emergencyContact: '+91 88997 60188',
      avatar: 'ID',
    },
    {
      id: '7',
      email: 'diya.joshi@school.com',
      firstName: 'Diya',
      lastName: 'Joshi',
      role: UserRole.STUDENT,
      isActive: true,
      createdAt: '2026-07-15T10:00:00Z',
      studentId: 'STU007',
      grade: 'Grade 11',
      section: 'D',
      parentId: 'PAR007',
      dateOfBirth: '2007-12-01',
      address: '78 Maple Ave, City',
      emergencyContact: '+91 77665 40199',
      avatar: 'DJ',
    },
    {
      id: '8',
      email: 'vivaan.malhotra@school.com',
      firstName: 'Vivaan',
      lastName: 'Malhotra',
      role: UserRole.STUDENT,
      isActive: true,
      createdAt: '2026-07-20T10:00:00Z',
      studentId: 'STU008',
      grade: 'Grade 12',
      section: 'A',
      parentId: 'PAR008',
      dateOfBirth: '2006-04-25',
      address: '90 Walnut Rd, Town',
      emergencyContact: '+91 70123 40210',
      avatar: 'VM',
    },
  ]);

  const filteredStudents = students.filter(student => {
    const matchesSearch =
      student.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.studentId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.email.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesGrade = !selectedGrade || student.grade === selectedGrade;
    const matchesSection = !selectedSection || student.section === selectedSection;

    return matchesSearch && matchesGrade && matchesSection;
  });

  const paginatedStudents = filteredStudents.slice(
    (page - 1) * rowsPerPage,
    page * rowsPerPage
  );

  const handleMenuClick = (event: React.MouseEvent<HTMLElement>, student: Student) => {
    setAnchorEl(event.currentTarget);
    setSelectedStudent(student);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleAction = (action: 'view' | 'edit' | 'delete') => {
    if (action === 'edit' && selectedStudent) {
      setForm({
        firstName: selectedStudent.firstName,
        lastName: selectedStudent.lastName,
        email: selectedStudent.email,
        studentId: selectedStudent.studentId,
        grade: selectedStudent.grade,
        section: selectedStudent.section,
        isActive: selectedStudent.isActive,
        emergencyContact: selectedStudent.emergencyContact,
        address: selectedStudent.address,
        dateOfBirth: selectedStudent.dateOfBirth,
      });
    }
    setDialogType(action);
    setOpenDialog(true);
    handleMenuClose();
  };

  const handleAdd = () => {
    setSelectedStudent(null);
    setForm(emptyForm);
    setDialogType('add');
    setOpenDialog(true);
  };

  const handleDialogClose = () => {
    setOpenDialog(false);
    setSelectedStudent(null);
  };

  const setField = <K extends keyof StudentForm>(key: K, value: StudentForm[K]) => {
    setForm(prev => ({ ...prev, [key]: value }));
  };

  const isFormValid =
    form.firstName.trim() !== '' &&
    form.lastName.trim() !== '' &&
    form.email.trim() !== '' &&
    form.studentId.trim() !== '';

  const handleSave = () => {
    if (!isFormValid) return;
    if (dialogType === 'add') {
      const newStudent: Student = {
        id: Date.now().toString(),
        email: form.email,
        firstName: form.firstName,
        lastName: form.lastName,
        role: UserRole.STUDENT,
        isActive: form.isActive,
        createdAt: new Date().toISOString(),
        studentId: form.studentId,
        grade: form.grade,
        section: form.section,
        parentId: '',
        dateOfBirth: form.dateOfBirth,
        address: form.address,
        emergencyContact: form.emergencyContact,
        avatar: makeAvatar(form.firstName, form.lastName),
      };
      setStudents(prev => [newStudent, ...prev]);
      toast.success('Student added');
    } else if (dialogType === 'edit' && selectedStudent) {
      setStudents(prev =>
        prev.map(s =>
          s.id === selectedStudent.id
            ? {
                ...s,
                firstName: form.firstName,
                lastName: form.lastName,
                email: form.email,
                studentId: form.studentId,
                grade: form.grade,
                section: form.section,
                isActive: form.isActive,
                emergencyContact: form.emergencyContact,
                address: form.address,
                dateOfBirth: form.dateOfBirth,
                avatar: makeAvatar(form.firstName, form.lastName),
              }
            : s
        )
      );
      toast.success('Student updated');
    }
    handleDialogClose();
  };

  const handleDelete = () => {
    if (selectedStudent) {
      setStudents(prev => prev.filter(s => s.id !== selectedStudent.id));
      toast.success('Student removed');
    }
    handleDialogClose();
  };

  const handleBulkImport = (imported: Record<string, string>[]) => {
    const mapped: Student[] = imported.map((r, i) => {
      const [firstName, ...rest] = (r.name || '').split(' ');
      const lastName = rest.join(' ');
      return {
        id: `${Date.now()}-${i}`,
        email: r.email,
        firstName: firstName || r.name,
        lastName,
        role: UserRole.STUDENT,
        isActive: true,
        createdAt: new Date().toISOString(),
        studentId: r.admissionNumber,
        grade: r.class,
        section: r.section,
        parentId: '',
        dateOfBirth: '',
        address: r.parentDetails || '',
        emergencyContact: r.contactNumber || '',
        avatar: makeAvatar(firstName || r.name, lastName),
      };
    });
    setStudents(prev => [...mapped, ...prev]);
  };

  const getStatusColor = (isActive: boolean) => {
    return isActive ? 'success' : 'error';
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
          label="Student ID"
          fullWidth
          required
          value={form.studentId}
          onChange={(e) => setField('studentId', e.target.value)}
          error={form.studentId.trim() === ''}
          helperText={form.studentId.trim() === '' ? 'Required' : ' '}
        />
      </Box>
      <Box sx={{ flex: '1 1 240px', minWidth: 0 }}>
        <FormControl fullWidth>
          <InputLabel>Grade</InputLabel>
          <Select
            value={form.grade}
            label="Grade"
            onChange={(e) => setField('grade', e.target.value)}
          >
            {grades.map((grade) => (
              <MenuItem key={grade} value={grade}>
                {grade}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>
      <Box sx={{ flex: '1 1 240px', minWidth: 0 }}>
        <FormControl fullWidth>
          <InputLabel>Section</InputLabel>
          <Select
            value={form.section}
            label="Section"
            onChange={(e) => setField('section', e.target.value)}
          >
            {sections.map((section) => (
              <MenuItem key={section} value={section}>
                Section {section}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>
      <Box sx={{ flex: '1 1 240px', minWidth: 0 }}>
        <TextField
          label="Emergency Contact"
          fullWidth
          value={form.emergencyContact}
          onChange={(e) => setField('emergencyContact', e.target.value)}
        />
      </Box>
      <Box sx={{ flex: '1 1 240px', minWidth: 0 }}>
        <TextField
          label="Date of Birth"
          type="date"
          fullWidth
          InputLabelProps={{ shrink: true }}
          value={form.dateOfBirth}
          onChange={(e) => setField('dateOfBirth', e.target.value)}
        />
      </Box>
      <Box sx={{ flex: '1 1 100%', minWidth: 0 }}>
        <TextField
          label="Address"
          fullWidth
          value={form.address}
          onChange={(e) => setField('address', e.target.value)}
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
          Student Management
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Manage and view all students in the school.
        </Typography>
      </Box>

      {/* Filters and Search */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, alignItems: 'center' }}>
            <Box sx={{ flex: '1 1 300px', minWidth: 0 }}>
              <TextField
                fullWidth
                placeholder="Search students..."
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
                <InputLabel>Grade</InputLabel>
                <Select
                  value={selectedGrade}
                  label="Grade"
                  onChange={(e) => setSelectedGrade(e.target.value)}
                >
                  <MenuItem value="">All Grades</MenuItem>
                  {grades.map((grade) => (
                    <MenuItem key={grade} value={grade}>
                      {grade}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Box>
            <Box sx={{ flex: '1 1 200px', minWidth: 0 }}>
              <FormControl fullWidth>
                <InputLabel>Section</InputLabel>
                <Select
                  value={selectedSection}
                  label="Section"
                  onChange={(e) => setSelectedSection(e.target.value)}
                >
                  <MenuItem value="">All Sections</MenuItem>
                  {sections.map((section) => (
                    <MenuItem key={section} value={section}>
                      Section {section}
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
                Add Student
              </Button>
            </Box>
          </Box>
        </CardContent>
      </Card>

      <BulkUploadDialog
        open={bulkOpen}
        onClose={() => setBulkOpen(false)}
        title="Students"
        columns={STUDENT_BULK_COLUMNS}
        keyField="admissionNumber"
        existingKeys={new Set(students.map((s) => s.studentId.toLowerCase()))}
        sampleRows={STUDENT_SAMPLE_ROWS}
        onImport={handleBulkImport}
      />

      {/* Results Summary */}
      <Box sx={{ mb: 2 }}>
        <Typography variant="body2" color="text.secondary">
          Showing {filteredStudents.length} of {students.length} students
        </Typography>
      </Box>

      {/* Students Table */}
      <Card>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Student</TableCell>
                <TableCell>Student ID</TableCell>
                <TableCell>Grade & Section</TableCell>
                <TableCell>Contact</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {paginatedStudents.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6}>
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
                      <Typography variant="h6">No students found</Typography>
                      <Typography variant="body2">
                        Try adjusting your search or filters, or add a new student.
                      </Typography>
                    </Box>
                  </TableCell>
                </TableRow>
              ) : (
                paginatedStudents.map((student) => (
                  <TableRow key={student.id} hover>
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
                      <Chip
                        label={`${student.grade} - Section ${student.section}`}
                        size="small"
                        color="primary"
                        variant="outlined"
                      />
                    </TableCell>
                    <TableCell>
                      <Box>
                        <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center', mb: 0.5 }}>
                          <Phone sx={{ fontSize: 16, mr: 1 }} />
                          {student.emergencyContact}
                        </Typography>
                        <Typography variant="caption" color="text.secondary" sx={{ display: 'flex', alignItems: 'center' }}>
                          <LocationOn sx={{ fontSize: 14, mr: 1 }} />
                          {student.address}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={student.isActive ? 'Active' : 'Inactive'}
                        size="small"
                        color={getStatusColor(student.isActive)}
                      />
                    </TableCell>
                    <TableCell>
                      <IconButton
                        onClick={(e) => handleMenuClick(e, student)}
                        size="small"
                        aria-label={`Actions for ${student.firstName} ${student.lastName}`}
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
      {filteredStudents.length > 0 && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
          <Pagination
            count={Math.ceil(filteredStudents.length / rowsPerPage)}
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
          Edit Student
        </MenuItem>
        <MenuItem onClick={() => handleAction('delete')} sx={{ color: 'error.main' }}>
          <Delete sx={{ mr: 1 }} />
          Delete Student
        </MenuItem>
      </Menu>

      {/* Student Dialog */}
      <Dialog open={openDialog} onClose={handleDialogClose} maxWidth="md" fullWidth>
        <DialogTitle>
          {dialogType === 'view' && 'Student Details'}
          {dialogType === 'edit' && 'Edit Student'}
          {dialogType === 'add' && 'Add Student'}
          {dialogType === 'delete' && 'Delete Student'}
        </DialogTitle>
        <DialogContent>
          {dialogType === 'view' && selectedStudent && (
            <Box sx={{ mt: 2 }}>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
                <Box sx={{ flex: '1 1 400px', minWidth: 0 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Avatar sx={{ width: 80, height: 80, mr: 2, bgcolor: 'primary.main' }}>
                      {selectedStudent.avatar}
                    </Avatar>
                    <Box>
                      <Typography variant="h6" fontWeight="bold">
                        {selectedStudent.firstName} {selectedStudent.lastName}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Student ID: {selectedStudent.studentId}
                      </Typography>
                    </Box>
                  </Box>
                </Box>
                <Box sx={{ flex: '1 1 400px', minWidth: 0 }}>
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
                      Academic Information
                    </Typography>
                    <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      <School sx={{ fontSize: 16, mr: 1 }} />
                      {selectedStudent.grade} - Section {selectedStudent.section}
                    </Typography>
                    <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center' }}>
                      <Person sx={{ fontSize: 16, mr: 1 }} />
                      Date of Birth: {selectedStudent.dateOfBirth ? new Date(selectedStudent.dateOfBirth).toLocaleDateString() : 'N/A'}
                    </Typography>
                  </Box>
                </Box>
                <Box sx={{ flex: '1 1 100%', minWidth: 0 }}>
                  <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
                    Contact Information
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
                    <Box sx={{ flex: '1 1 300px', minWidth: 0 }}>
                      <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                        <Email sx={{ fontSize: 16, mr: 1 }} />
                        {selectedStudent.email}
                      </Typography>
                      <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center' }}>
                        <Phone sx={{ fontSize: 16, mr: 1 }} />
                        {selectedStudent.emergencyContact}
                      </Typography>
                    </Box>
                    <Box sx={{ flex: '1 1 300px', minWidth: 0 }}>
                      <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center' }}>
                        <LocationOn sx={{ fontSize: 16, mr: 1 }} />
                        {selectedStudent.address}
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              </Box>
            </Box>
          )}
          {(dialogType === 'edit' || dialogType === 'add') && renderForm()}
          {dialogType === 'delete' && selectedStudent && (
            <Alert severity="warning" sx={{ mt: 2 }}>
              Are you sure you want to delete {selectedStudent.firstName} {selectedStudent.lastName}?
              This action cannot be undone.
            </Alert>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDialogClose}>Cancel</Button>
          {(dialogType === 'edit' || dialogType === 'add') && (
            <Button variant="contained" onClick={handleSave} disabled={!isFormValid}>
              {dialogType === 'add' ? 'Add Student' : 'Save Changes'}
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

export default StudentList;
