import React, { useState } from 'react';
import {
  Box,
  Card,
  Typography,
  Button,
  Container,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Avatar,
  Chip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
} from '@mui/material';
import {
  Add,
  Edit,
  Delete,
  MenuBook,
  LibraryBooks,
  ArrowBack,
  Person,
} from '@mui/icons-material';
import { toast } from 'react-hot-toast';
import { BRAND } from '../../config/brandColors';

const PRIMARY = BRAND.blue;
const NAVY = BRAND.navy;
const GOLD = BRAND.gold;

interface SubjectRow {
  id: number;
  name: string;
  teacher: string;
  gradeLevel: string;
  classSections: string[];
}

const initialSubjects: SubjectRow[] = [
  { id: 1, name: 'Mathematics', teacher: 'Sarah Williams', gradeLevel: 'Grade 10', classSections: ['Grade 10 - A', 'Grade 10 - B'] },
  { id: 2, name: 'Physics', teacher: 'Mike Johnson', gradeLevel: 'Grade 10', classSections: ['Grade 10 - A'] },
  { id: 3, name: 'Chemistry', teacher: 'Emily Carter', gradeLevel: 'Grade 10', classSections: ['Grade 10 - A', 'Grade 10 - B', 'Grade 10 - C'] },
  { id: 4, name: 'English', teacher: 'David Lee', gradeLevel: 'Grade 9', classSections: ['Grade 9 - A', 'Grade 9 - B'] },
  { id: 5, name: 'Biology', teacher: 'Priya Sharma', gradeLevel: 'Grade 9', classSections: ['Grade 9 - A'] },
  { id: 6, name: 'History', teacher: 'Robert Brown', gradeLevel: 'Grade 8', classSections: ['Grade 8 - A', 'Grade 8 - B'] },
  { id: 7, name: 'Geography', teacher: 'Anna Davis', gradeLevel: 'Grade 8', classSections: ['Grade 8 - A'] },
  { id: 8, name: 'Computer Science', teacher: 'James Miller', gradeLevel: 'Grade 10', classSections: ['Grade 10 - A', 'Grade 10 - B'] },
];

const emptyForm = { name: '', teacher: '', gradeLevel: '', classSections: '' };

const getInitials = (name: string): string =>
  name
    .trim()
    .split(/\s+/)
    .map((p) => p.charAt(0).toUpperCase())
    .slice(0, 2)
    .join('') || '?';

const SubjectsManagement: React.FC = () => {
  const [subjects, setSubjects] = useState<SubjectRow[]>(initialSubjects);
  const [openDialog, setOpenDialog] = useState(false);
  const [editing, setEditing] = useState<SubjectRow | null>(null);
  const [form, setForm] = useState<{ [k: string]: string }>(emptyForm);
  const [selectedSubject, setSelectedSubject] = useState<SubjectRow | null>(null);

  const handleAdd = () => {
    setEditing(null);
    setForm(emptyForm);
    setOpenDialog(true);
  };

  const handleEdit = (row: SubjectRow) => {
    setEditing(row);
    setForm({
      name: row.name,
      teacher: row.teacher,
      gradeLevel: row.gradeLevel,
      classSections: row.classSections.join(', '),
    });
    setOpenDialog(true);
  };

  const handleDelete = (id: number) => {
    setSubjects((prev) => prev.filter((s) => s.id !== id));
    if (selectedSubject?.id === id) setSelectedSubject(null);
    toast.success('Subject deleted');
  };

  const isValid = form.name.trim() !== '';

  const parseSections = (value: string): string[] =>
    value
      .split(',')
      .map((s) => s.trim())
      .filter((s) => s !== '');

  const handleSave = () => {
    if (!isValid) return;
    const classSections = parseSections(form.classSections);
    if (editing) {
      const updated: SubjectRow = {
        ...editing,
        name: form.name,
        teacher: form.teacher,
        gradeLevel: form.gradeLevel,
        classSections,
      };
      setSubjects((prev) => prev.map((s) => (s.id === editing.id ? updated : s)));
      setSelectedSubject((prev) => (prev?.id === editing.id ? updated : prev));
      toast.success('Subject updated');
    } else {
      const newRow: SubjectRow = {
        id: Date.now(),
        name: form.name,
        teacher: form.teacher,
        gradeLevel: form.gradeLevel,
        classSections,
      };
      setSubjects((prev) => [...prev, newRow]);
      toast.success('Subject added');
    }
    setOpenDialog(false);
  };

  const renderDetail = (subject: SubjectRow) => (
    <Box>
      <Button
        startIcon={<ArrowBack />}
        onClick={() => setSelectedSubject(null)}
        sx={{ color: PRIMARY, mb: 3 }}
      >
        Back to subjects
      </Button>

      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 4 }}>
        <Avatar sx={{ bgcolor: PRIMARY, width: 56, height: 56 }}>
          <MenuBook />
        </Avatar>
        <Box>
          <Typography variant="h4" component="h1" fontWeight="bold" sx={{ color: NAVY }}>
            {subject.name}
          </Typography>
          <Typography variant="body1" color="text.secondary">
            {subject.gradeLevel || 'No grade level set'}
          </Typography>
        </Box>
      </Box>

      <Card sx={{ borderRadius: 2, boxShadow: '0 2px 12px rgba(10, 46, 82, 0.08)', border: '1px solid #eef2f6', p: 3, mb: 3 }}>
        <Typography variant="overline" sx={{ color: GOLD, fontWeight: 'bold', letterSpacing: 1 }}>
          Teacher
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 1 }}>
          <Avatar sx={{ bgcolor: NAVY, fontWeight: 'bold' }}>
            {subject.teacher ? getInitials(subject.teacher) : <Person />}
          </Avatar>
          <Box>
            <Typography variant="subtitle1" fontWeight="bold" sx={{ color: NAVY }}>
              {subject.teacher || 'Unassigned'}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {subject.gradeLevel || '-'}
            </Typography>
          </Box>
        </Box>
      </Card>

      <Card sx={{ borderRadius: 2, boxShadow: '0 2px 12px rgba(10, 46, 82, 0.08)', border: '1px solid #eef2f6' }}>
        <Box sx={{ px: 3, pt: 3, pb: 1 }}>
          <Typography variant="h6" fontWeight="bold" sx={{ color: NAVY }}>
            Where it&apos;s taught
          </Typography>
        </Box>
        {subject.classSections.length === 0 ? (
          <Box sx={{ textAlign: 'center', py: 6, px: 3 }}>
            <Typography variant="body2" color="text.secondary">
              This subject is not assigned to any class-section yet.
            </Typography>
          </Box>
        ) : (
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow sx={{ backgroundColor: 'rgba(11, 95, 176, 0.05)' }}>
                  <TableCell sx={{ fontWeight: 'bold', color: NAVY }}>Teacher</TableCell>
                  <TableCell sx={{ fontWeight: 'bold', color: NAVY }}>Class-Section</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {subject.classSections.map((section) => (
                  <TableRow key={section} hover>
                    <TableCell>{subject.teacher || 'Unassigned'}</TableCell>
                    <TableCell>
                      <Chip
                        label={section}
                        size="small"
                        sx={{ bgcolor: 'rgba(11, 95, 176, 0.1)', color: PRIMARY, fontWeight: 'bold' }}
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Card>
    </Box>
  );

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      {selectedSubject ? (
        renderDetail(selectedSubject)
      ) : (
        <>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: { xs: 'flex-start', sm: 'center' }, flexDirection: { xs: 'column', sm: 'row' }, gap: 2, mb: 4 }}>
            <Box>
              <Typography variant="h4" component="h1" gutterBottom fontWeight="bold" sx={{ color: NAVY }}>
                Subjects Management
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Configure academic subjects, curriculum, and course assignments.
              </Typography>
            </Box>
            <Button
              variant="contained"
              startIcon={<Add />}
              onClick={handleAdd}
              sx={{ bgcolor: PRIMARY, '&:hover': { bgcolor: NAVY }, px: 3, whiteSpace: 'nowrap' }}
            >
              Add Subject
            </Button>
          </Box>

          {subjects.length === 0 ? (
            <Card sx={{ borderRadius: 2, boxShadow: '0 2px 12px rgba(10, 46, 82, 0.08)', border: '1px solid #eef2f6' }}>
              <Box sx={{ textAlign: 'center', py: 8, px: 3 }}>
                <LibraryBooks sx={{ fontSize: 64, color: PRIMARY, opacity: 0.4, mb: 2 }} />
                <Typography variant="h6" fontWeight="bold" sx={{ color: NAVY }} gutterBottom>
                  No subjects yet
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                  Get started by adding your first subject.
                </Typography>
                <Button variant="contained" startIcon={<Add />} onClick={handleAdd} sx={{ bgcolor: PRIMARY, '&:hover': { bgcolor: NAVY } }}>
                  Add Subject
                </Button>
              </Box>
            </Card>
          ) : (
            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
                gap: 3,
              }}
            >
              {subjects.map((subject) => (
                <Card
                  key={subject.id}
                  onClick={() => setSelectedSubject(subject)}
                  sx={{
                    borderRadius: 2,
                    boxShadow: '0 2px 12px rgba(10, 46, 82, 0.08)',
                    border: '1px solid #eef2f6',
                    p: 3,
                    cursor: 'pointer',
                    transition: 'transform 0.15s ease, box-shadow 0.15s ease',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: '0 8px 24px rgba(10, 46, 82, 0.14)',
                    },
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', mb: 2 }}>
                    <Box
                      sx={{
                        width: 48,
                        height: 48,
                        borderRadius: 2,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        bgcolor: 'rgba(11, 95, 176, 0.1)',
                        color: PRIMARY,
                      }}
                    >
                      <MenuBook />
                    </Box>
                    <Box sx={{ display: 'flex' }}>
                      <IconButton
                        size="small"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleEdit(subject);
                        }}
                        sx={{ color: PRIMARY }}
                      >
                        <Edit fontSize="small" />
                      </IconButton>
                      <IconButton
                        size="small"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDelete(subject.id);
                        }}
                        color="error"
                      >
                        <Delete fontSize="small" />
                      </IconButton>
                    </Box>
                  </Box>
                  <Typography variant="h6" fontWeight="bold" sx={{ color: NAVY }} gutterBottom>
                    {subject.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {subject.teacher || 'Unassigned'}
                  </Typography>
                  <Box sx={{ mt: 1.5 }}>
                    <Chip
                      label={subject.gradeLevel || 'No grade'}
                      size="small"
                      sx={{ bgcolor: 'rgba(202, 138, 4, 0.12)', color: GOLD, fontWeight: 'bold' }}
                    />
                  </Box>
                </Card>
              ))}
            </Box>
          )}
        </>
      )}

      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 'bold', color: NAVY }}>
          {editing ? 'Edit Subject' : 'Add New Subject'}
        </DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' }, gap: 2, mt: 1 }}>
            <TextField
              fullWidth
              label="Subject Name"
              placeholder="Mathematics"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
              error={form.name.trim() === ''}
              helperText={form.name.trim() === '' ? 'Required' : ' '}
            />
            <TextField
              fullWidth
              label="Grade Level"
              placeholder="Grade 10"
              value={form.gradeLevel}
              onChange={(e) => setForm({ ...form, gradeLevel: e.target.value })}
            />
            <Box sx={{ gridColumn: { xs: '1', sm: '1 / -1' } }}>
              <TextField
                fullWidth
                label="Assigned Teacher"
                value={form.teacher}
                onChange={(e) => setForm({ ...form, teacher: e.target.value })}
              />
            </Box>
            <Box sx={{ gridColumn: { xs: '1', sm: '1 / -1' } }}>
              <TextField
                fullWidth
                label="Class-Sections"
                placeholder="Grade 10 - A, Grade 10 - B"
                value={form.classSections}
                onChange={(e) => setForm({ ...form, classSections: e.target.value })}
                helperText="Separate multiple class-sections with commas"
              />
            </Box>
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleSave} disabled={!isValid} sx={{ bgcolor: PRIMARY, '&:hover': { bgcolor: NAVY } }}>
            {editing ? 'Update' : 'Add'} Subject
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default SubjectsManagement;
