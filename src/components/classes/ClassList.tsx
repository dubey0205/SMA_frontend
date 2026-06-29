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
  People,
  SearchOff,
  MeetingRoom,
} from '@mui/icons-material';
import { toast } from 'react-hot-toast';
import type { Class } from '../../types';

// Local model extends the global Class with a couple of display-only fields
// (room, capacity, classTeacher) that aren't on the strict global type.
interface ClassRow extends Class {
  room?: string;
  capacity?: number;
  classTeacher?: string;
}

type ClassForm = {
  name: string;
  grade: string;
  section: string;
  classTeacher: string;
  room: string;
  capacity: string;
  subjects: string;
  studentCount: string;
};

const grades = ['Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'];
const sections = ['A', 'B', 'C', 'D'];

const emptyForm: ClassForm = {
  name: '',
  grade: 'Grade 9',
  section: 'A',
  classTeacher: '',
  room: '',
  capacity: '',
  subjects: '',
  studentCount: '',
};

const splitList = (value: string) =>
  value
    .split(',')
    .map(v => v.trim())
    .filter(v => v.length > 0);

const ClassList: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGrade, setSelectedGrade] = useState('');
  const [page, setPage] = useState(1);
  const [rowsPerPage] = useState(10);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [selectedClass, setSelectedClass] = useState<ClassRow | null>(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [dialogType, setDialogType] = useState<'view' | 'edit' | 'delete' | 'add'>('view');
  const [form, setForm] = useState<ClassForm>(emptyForm);

  const [classes, setClasses] = useState<ClassRow[]>([
    {
      id: '1',
      name: 'Grade 10A',
      grade: 'Grade 10',
      section: 'A',
      teacherId: 'TCH001',
      classTeacher: 'Sarah Johnson',
      room: 'Room 101',
      capacity: 35,
      students: ['STU001', 'STU002', 'STU003'],
      subjects: ['Mathematics', 'Physics', 'Chemistry'],
      schedule: [],
    },
    {
      id: '2',
      name: 'Grade 9B',
      grade: 'Grade 9',
      section: 'B',
      teacherId: 'TCH002',
      classTeacher: 'Michael Brown',
      room: 'Room 102',
      capacity: 30,
      students: ['STU004', 'STU005', 'STU006'],
      subjects: ['Mathematics', 'Biology', 'History'],
      schedule: [],
    },
    {
      id: '3',
      name: 'Grade 11A',
      grade: 'Grade 11',
      section: 'A',
      teacherId: 'TCH003',
      classTeacher: 'Emma Davis',
      room: 'Room 201',
      capacity: 32,
      students: ['STU007', 'STU008', 'STU009', 'STU010'],
      subjects: ['English Literature', 'History', 'Geography'],
      schedule: [],
    },
    {
      id: '4',
      name: 'Grade 12A',
      grade: 'Grade 12',
      section: 'A',
      teacherId: 'TCH006',
      classTeacher: 'James Wilson',
      room: 'Room 202',
      capacity: 28,
      students: ['STU011', 'STU012'],
      subjects: ['Physics', 'Mathematics', 'Computer Science'],
      schedule: [],
    },
    {
      id: '5',
      name: 'Grade 10B',
      grade: 'Grade 10',
      section: 'B',
      teacherId: 'TCH007',
      classTeacher: 'Patricia Moore',
      room: 'Room 103',
      capacity: 34,
      students: ['STU013', 'STU014', 'STU015'],
      subjects: ['Biology', 'Chemistry', 'Mathematics'],
      schedule: [],
    },
    {
      id: '6',
      name: 'Grade 11B',
      grade: 'Grade 11',
      section: 'B',
      teacherId: 'TCH008',
      classTeacher: 'William Taylor',
      room: 'Room 203',
      capacity: 30,
      students: ['STU016', 'STU017', 'STU018', 'STU019'],
      subjects: ['History', 'Geography'],
      schedule: [],
    },
    {
      id: '7',
      name: 'Grade 9A',
      grade: 'Grade 9',
      section: 'A',
      teacherId: 'TCH005',
      classTeacher: 'Linda Garcia',
      room: 'Room 104',
      capacity: 30,
      students: ['STU020', 'STU021'],
      subjects: ['Geography', 'English Literature'],
      schedule: [],
    },
    {
      id: '8',
      name: 'Grade 12B',
      grade: 'Grade 12',
      section: 'B',
      teacherId: 'TCH004',
      classTeacher: 'Robert Miller',
      room: 'Room 204',
      capacity: 26,
      students: ['STU022', 'STU023', 'STU024'],
      subjects: ['Computer Science', 'Mathematics'],
      schedule: [],
    },
  ]);

  const filteredClasses = classes.filter(cls => {
    const matchesSearch =
      cls.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cls.grade.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesGrade = !selectedGrade || cls.grade === selectedGrade;

    return matchesSearch && matchesGrade;
  });

  const paginatedClasses = filteredClasses.slice(
    (page - 1) * rowsPerPage,
    page * rowsPerPage
  );

  const handleMenuClick = (event: React.MouseEvent<HTMLElement>, cls: ClassRow) => {
    setAnchorEl(event.currentTarget);
    setSelectedClass(cls);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleAction = (action: 'view' | 'edit' | 'delete') => {
    if (action === 'edit' && selectedClass) {
      setForm({
        name: selectedClass.name,
        grade: selectedClass.grade,
        section: selectedClass.section,
        classTeacher: selectedClass.classTeacher || '',
        room: selectedClass.room || '',
        capacity: selectedClass.capacity != null ? String(selectedClass.capacity) : '',
        subjects: selectedClass.subjects.join(', '),
        studentCount: String(selectedClass.students.length),
      });
    }
    setDialogType(action);
    setOpenDialog(true);
    handleMenuClose();
  };

  const handleAdd = () => {
    setSelectedClass(null);
    setForm(emptyForm);
    setDialogType('add');
    setOpenDialog(true);
  };

  const handleDialogClose = () => {
    setOpenDialog(false);
    setSelectedClass(null);
  };

  const setField = <K extends keyof ClassForm>(key: K, value: ClassForm[K]) => {
    setForm(prev => ({ ...prev, [key]: value }));
  };

  const isFormValid =
    form.name.trim() !== '' &&
    form.grade.trim() !== '' &&
    form.section.trim() !== '';

  // Build a students placeholder array so .length reflects the desired count.
  const buildStudents = (count: number, existing: string[] = []): string[] => {
    if (count <= 0) return [];
    if (count === existing.length) return existing;
    return Array.from({ length: count }, (_, i) => existing[i] || `STU-${Date.now()}-${i}`);
  };

  const handleSave = () => {
    if (!isFormValid) return;
    const countNum = Math.max(0, Number(form.studentCount) || 0);
    const capacityNum = form.capacity.trim() === '' ? undefined : Number(form.capacity);
    if (dialogType === 'add') {
      const newClass: ClassRow = {
        id: Date.now().toString(),
        name: form.name,
        grade: form.grade,
        section: form.section,
        teacherId: '',
        classTeacher: form.classTeacher,
        room: form.room,
        capacity: capacityNum,
        students: buildStudents(countNum),
        subjects: splitList(form.subjects),
        schedule: [],
      };
      setClasses(prev => [newClass, ...prev]);
      toast.success('Class added');
    } else if (dialogType === 'edit' && selectedClass) {
      setClasses(prev =>
        prev.map(c =>
          c.id === selectedClass.id
            ? {
                ...c,
                name: form.name,
                grade: form.grade,
                section: form.section,
                classTeacher: form.classTeacher,
                room: form.room,
                capacity: capacityNum,
                subjects: splitList(form.subjects),
                students: buildStudents(countNum, c.students),
              }
            : c
        )
      );
      toast.success('Class updated');
    }
    handleDialogClose();
  };

  const handleDelete = () => {
    if (selectedClass) {
      setClasses(prev => prev.filter(c => c.id !== selectedClass.id));
      toast.success('Class removed');
    }
    handleDialogClose();
  };

  const renderForm = () => (
    <Box sx={{ mt: 1, display: 'flex', flexWrap: 'wrap', gap: 2 }}>
      <Box sx={{ flex: '1 1 100%', minWidth: 0 }}>
        <TextField
          label="Class Name"
          fullWidth
          required
          value={form.name}
          onChange={(e) => setField('name', e.target.value)}
          error={form.name.trim() === ''}
          helperText={form.name.trim() === '' ? 'Required' : 'e.g. Grade 10A'}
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
          label="Class Teacher"
          fullWidth
          value={form.classTeacher}
          onChange={(e) => setField('classTeacher', e.target.value)}
        />
      </Box>
      <Box sx={{ flex: '1 1 240px', minWidth: 0 }}>
        <TextField
          label="Room"
          fullWidth
          value={form.room}
          onChange={(e) => setField('room', e.target.value)}
        />
      </Box>
      <Box sx={{ flex: '1 1 240px', minWidth: 0 }}>
        <TextField
          label="Capacity"
          type="number"
          fullWidth
          value={form.capacity}
          onChange={(e) => setField('capacity', e.target.value)}
          inputProps={{ min: 0 }}
        />
      </Box>
      <Box sx={{ flex: '1 1 240px', minWidth: 0 }}>
        <TextField
          label="Number of Students"
          type="number"
          fullWidth
          value={form.studentCount}
          onChange={(e) => setField('studentCount', e.target.value)}
          inputProps={{ min: 0 }}
        />
      </Box>
      <Box sx={{ flex: '1 1 100%', minWidth: 0 }}>
        <TextField
          label="Subjects (comma-separated)"
          fullWidth
          value={form.subjects}
          onChange={(e) => setField('subjects', e.target.value)}
          helperText="e.g. Mathematics, Physics, Chemistry"
        />
      </Box>
    </Box>
  );

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
          Class Management
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Manage and view all classes in the school.
        </Typography>
      </Box>

      {/* Filters and Search */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, alignItems: 'center' }}>
            <Box sx={{ flex: '1 1 400px', minWidth: 0 }}>
              <TextField
                fullWidth
                placeholder="Search classes..."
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
            <Box sx={{ flex: '1 1 300px', minWidth: 0 }}>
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
              <Button
                variant="contained"
                fullWidth
                startIcon={<Add />}
                sx={{ py: 1.5 }}
                onClick={handleAdd}
              >
                Add Class
              </Button>
            </Box>
          </Box>
        </CardContent>
      </Card>

      {/* Results Summary */}
      <Box sx={{ mb: 2 }}>
        <Typography variant="body2" color="text.secondary">
          Showing {filteredClasses.length} of {classes.length} classes
        </Typography>
      </Box>

      {/* Classes Table */}
      <Card>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Class</TableCell>
                <TableCell>Grade & Section</TableCell>
                <TableCell>Room</TableCell>
                <TableCell>Students</TableCell>
                <TableCell>Subjects</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {paginatedClasses.length === 0 ? (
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
                      <SearchOff sx={{ fontSize: 48, mb: 1, opacity: 0.5 }} />
                      <Typography variant="h6">No classes found</Typography>
                      <Typography variant="body2">
                        Try adjusting your search or filters, or add a new class.
                      </Typography>
                    </Box>
                  </TableCell>
                </TableRow>
              ) : (
                paginatedClasses.map((cls) => (
                  <TableRow key={cls.id} hover>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <Avatar sx={{ mr: 2, bgcolor: 'primary.main' }}>
                          <School />
                        </Avatar>
                        <Box>
                          <Typography variant="subtitle2" fontWeight="bold">
                            {cls.name}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {cls.classTeacher ? `Teacher: ${cls.classTeacher}` : `Teacher ID: ${cls.teacherId}`}
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Chip
                        label={`${cls.grade} - Section ${cls.section}`}
                        size="small"
                        color="primary"
                        variant="outlined"
                      />
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <MeetingRoom sx={{ fontSize: 16, mr: 1, color: 'text.secondary' }} />
                        <Typography variant="body2">{cls.room || '-'}</Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <People sx={{ fontSize: 16, mr: 1, color: 'text.secondary' }} />
                        <Typography variant="body2" fontWeight="bold">
                          {cls.students.length}
                          {cls.capacity != null ? ` / ${cls.capacity}` : ''} students
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                        {cls.subjects.map((subject) => (
                          <Chip
                            key={subject}
                            label={subject}
                            size="small"
                            color="secondary"
                            variant="outlined"
                          />
                        ))}
                      </Box>
                    </TableCell>
                    <TableCell>
                      <IconButton
                        onClick={(e) => handleMenuClick(e, cls)}
                        size="small"
                        aria-label={`Actions for ${cls.name}`}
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
      {filteredClasses.length > 0 && (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 3 }}>
          <Pagination
            count={Math.ceil(filteredClasses.length / rowsPerPage)}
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
          Edit Class
        </MenuItem>
        <MenuItem onClick={() => handleAction('delete')} sx={{ color: 'error.main' }}>
          <Delete sx={{ mr: 1 }} />
          Delete Class
        </MenuItem>
      </Menu>

      {/* Class Dialog */}
      <Dialog open={openDialog} onClose={handleDialogClose} maxWidth="md" fullWidth>
        <DialogTitle>
          {dialogType === 'view' && 'Class Details'}
          {dialogType === 'edit' && 'Edit Class'}
          {dialogType === 'add' && 'Add Class'}
          {dialogType === 'delete' && 'Delete Class'}
        </DialogTitle>
        <DialogContent>
          {dialogType === 'view' && selectedClass && (
            <Box sx={{ mt: 2 }}>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
                <Box sx={{ flex: '1 1 400px', minWidth: 0 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                    <Avatar sx={{ width: 80, height: 80, mr: 2, bgcolor: 'primary.main' }}>
                      <School />
                    </Avatar>
                    <Box>
                      <Typography variant="h6" fontWeight="bold">
                        {selectedClass.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {selectedClass.classTeacher ? `Teacher: ${selectedClass.classTeacher}` : `Teacher ID: ${selectedClass.teacherId}`}
                      </Typography>
                    </Box>
                  </Box>
                </Box>
                <Box sx={{ flex: '1 1 400px', minWidth: 0 }}>
                  <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
                    Class Information
                  </Typography>
                  <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <School sx={{ fontSize: 16, mr: 1 }} />
                    {selectedClass.grade} - Section {selectedClass.section}
                  </Typography>
                  <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    <MeetingRoom sx={{ fontSize: 16, mr: 1 }} />
                    {selectedClass.room || 'No room assigned'}
                  </Typography>
                  <Typography variant="body2" sx={{ display: 'flex', alignItems: 'center' }}>
                    <People sx={{ fontSize: 16, mr: 1 }} />
                    {selectedClass.students.length}
                    {selectedClass.capacity != null ? ` / ${selectedClass.capacity}` : ''} students enrolled
                  </Typography>
                </Box>
                <Box sx={{ flex: '1 1 100%', minWidth: 0 }}>
                  <Typography variant="subtitle2" fontWeight="bold" gutterBottom>
                    Subjects Taught
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                    {selectedClass.subjects.map((subject) => (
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
              </Box>
            </Box>
          )}
          {(dialogType === 'edit' || dialogType === 'add') && renderForm()}
          {dialogType === 'delete' && selectedClass && (
            <Alert severity="warning" sx={{ mt: 2 }}>
              Are you sure you want to delete {selectedClass.name}?
              This action cannot be undone.
            </Alert>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDialogClose}>Cancel</Button>
          {(dialogType === 'edit' || dialogType === 'add') && (
            <Button variant="contained" onClick={handleSave} disabled={!isFormValid}>
              {dialogType === 'add' ? 'Add Class' : 'Save Changes'}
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

export default ClassList;
