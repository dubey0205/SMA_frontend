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
} from '@mui/icons-material';
import { toast } from 'react-hot-toast';
import { BRAND } from '../../config/brandColors';

const PRIMARY = BRAND.blue;
const NAVY = BRAND.navy;
const GOLD = BRAND.gold;

interface SubjectRow {
  id: number;
  name: string;
  code: string;
  credits: number;
  teacher: string;
  gradeLevel: string;
}

const initialSubjects: SubjectRow[] = [
  { id: 1, name: 'Mathematics', code: 'MATH101', credits: 4, teacher: 'Sarah Williams', gradeLevel: 'Grade 10' },
  { id: 2, name: 'Physics', code: 'PHY201', credits: 4, teacher: 'Mike Johnson', gradeLevel: 'Grade 10' },
  { id: 3, name: 'Chemistry', code: 'CHEM201', credits: 4, teacher: 'Emily Carter', gradeLevel: 'Grade 10' },
  { id: 4, name: 'English', code: 'ENG101', credits: 3, teacher: 'David Lee', gradeLevel: 'Grade 9' },
  { id: 5, name: 'Biology', code: 'BIO201', credits: 4, teacher: 'Priya Sharma', gradeLevel: 'Grade 9' },
  { id: 6, name: 'History', code: 'HIST101', credits: 3, teacher: 'Robert Brown', gradeLevel: 'Grade 8' },
  { id: 7, name: 'Geography', code: 'GEO101', credits: 3, teacher: 'Anna Davis', gradeLevel: 'Grade 8' },
  { id: 8, name: 'Computer Science', code: 'CS101', credits: 4, teacher: 'James Miller', gradeLevel: 'Grade 10' },
];

const emptyForm = { name: '', code: '', credits: '', teacher: '', gradeLevel: '' };

const SubjectsManagement: React.FC = () => {
  const [subjects, setSubjects] = useState<SubjectRow[]>(initialSubjects);
  const [openDialog, setOpenDialog] = useState(false);
  const [editing, setEditing] = useState<SubjectRow | null>(null);
  const [form, setForm] = useState<{ [k: string]: string }>(emptyForm);

  const handleAdd = () => {
    setEditing(null);
    setForm(emptyForm);
    setOpenDialog(true);
  };

  const handleEdit = (row: SubjectRow) => {
    setEditing(row);
    setForm({
      name: row.name,
      code: row.code,
      credits: String(row.credits),
      teacher: row.teacher,
      gradeLevel: row.gradeLevel,
    });
    setOpenDialog(true);
  };

  const handleDelete = (id: number) => {
    setSubjects((prev) => prev.filter((s) => s.id !== id));
    toast.success('Subject deleted');
  };

  const isValid = form.name.trim() !== '' && form.code.trim() !== '';

  const handleSave = () => {
    if (!isValid) return;
    const credits = Number(form.credits) || 0;
    if (editing) {
      setSubjects((prev) =>
        prev.map((s) =>
          s.id === editing.id
            ? { ...s, name: form.name, code: form.code, credits, teacher: form.teacher, gradeLevel: form.gradeLevel }
            : s
        )
      );
      toast.success('Subject updated');
    } else {
      const newRow: SubjectRow = {
        id: Date.now(),
        name: form.name,
        code: form.code,
        credits,
        teacher: form.teacher,
        gradeLevel: form.gradeLevel,
      };
      setSubjects((prev) => [...prev, newRow]);
      toast.success('Subject added');
    }
    setOpenDialog(false);
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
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

      <Card sx={{ borderRadius: 2, boxShadow: '0 2px 12px rgba(10, 46, 82, 0.08)', border: '1px solid #eef2f6' }}>
        {subjects.length === 0 ? (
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
        ) : (
          <TableContainer>
            <Table sx={{ minWidth: 700 }}>
              <TableHead>
                <TableRow sx={{ backgroundColor: 'rgba(11, 95, 176, 0.05)' }}>
                  <TableCell sx={{ fontWeight: 'bold', color: NAVY }}>Subject</TableCell>
                  <TableCell sx={{ fontWeight: 'bold', color: NAVY }}>Code</TableCell>
                  <TableCell sx={{ fontWeight: 'bold', color: NAVY }}>Credits</TableCell>
                  <TableCell sx={{ fontWeight: 'bold', color: NAVY }}>Assigned Teacher</TableCell>
                  <TableCell sx={{ fontWeight: 'bold', color: NAVY }}>Grade Level</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 'bold', color: NAVY }}>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {subjects.map((subject) => (
                  <TableRow key={subject.id} hover>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Avatar sx={{ bgcolor: PRIMARY }}>
                          <MenuBook />
                        </Avatar>
                        <Typography variant="subtitle2" fontWeight="bold">
                          {subject.name}
                        </Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Chip label={subject.code} size="small" sx={{ bgcolor: 'rgba(11, 95, 176, 0.1)', color: PRIMARY, fontWeight: 'bold' }} />
                    </TableCell>
                    <TableCell>
                      <Chip label={`${subject.credits} cr`} size="small" sx={{ bgcolor: 'rgba(202, 138, 4, 0.12)', color: GOLD, fontWeight: 'bold' }} />
                    </TableCell>
                    <TableCell>{subject.teacher || '-'}</TableCell>
                    <TableCell>{subject.gradeLevel || '-'}</TableCell>
                    <TableCell align="right">
                      <IconButton size="small" onClick={() => handleEdit(subject)} sx={{ color: PRIMARY }}>
                        <Edit fontSize="small" />
                      </IconButton>
                      <IconButton size="small" onClick={() => handleDelete(subject.id)} color="error">
                        <Delete fontSize="small" />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Card>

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
              label="Subject Code"
              placeholder="MATH101"
              value={form.code}
              onChange={(e) => setForm({ ...form, code: e.target.value })}
              required
              error={form.code.trim() === ''}
              helperText={form.code.trim() === '' ? 'Required' : ' '}
            />
            <TextField
              fullWidth
              label="Credits"
              type="number"
              value={form.credits}
              onChange={(e) => setForm({ ...form, credits: e.target.value })}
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
