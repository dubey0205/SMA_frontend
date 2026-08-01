import React, { useMemo, useState } from 'react';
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
  Collapse,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
} from '@mui/material';
import {
  School,
  Add,
  People,
  Edit,
  Delete,
  ClassOutlined,
  ExpandMore,
  ExpandLess,
} from '@mui/icons-material';
import { toast } from 'react-hot-toast';
import { BRAND } from '../../config/brandColors';

const PRIMARY = BRAND.blue;
const NAVY = BRAND.navy;

interface ClassRow {
  id: number;
  name: string;
  grade: string;
  section: string;
  teacher: string;
  students: number;
  room: string;
}

interface GradeGroup {
  grade: string;
  sections: ClassRow[];
  totalStudents: number;
}

const initialClasses: ClassRow[] = [
  { id: 1, name: 'Grade 10 - A', grade: 'Grade 10', section: 'A', teacher: 'Anika Rao', students: 32, room: 'Room 201' },
  { id: 2, name: 'Grade 10 - B', grade: 'Grade 10', section: 'B', teacher: 'Arjun Sharma', students: 30, room: 'Room 202' },
  { id: 3, name: 'Grade 9 - A', grade: 'Grade 9', section: 'A', teacher: 'Kiara Joshi', students: 28, room: 'Room 105' },
  { id: 4, name: 'Grade 9 - B', grade: 'Grade 9', section: 'B', teacher: 'Reyansh Verma', students: 29, room: 'Room 106' },
  { id: 5, name: 'Grade 8 - A', grade: 'Grade 8', section: 'A', teacher: 'Priya Sharma', students: 31, room: 'Room 011' },
  { id: 6, name: 'Grade 8 - B', grade: 'Grade 8', section: 'B', teacher: 'Vihaan Malhotra', students: 27, room: 'Room 012' },
];

const emptyForm = { name: '', grade: '', section: '', teacher: '', students: '', room: '' };

const ClassesManagement: React.FC = () => {
  const [classes, setClasses] = useState<ClassRow[]>(initialClasses);
  const [openDialog, setOpenDialog] = useState(false);
  const [editing, setEditing] = useState<ClassRow | null>(null);
  const [form, setForm] = useState<{ [k: string]: string }>(emptyForm);
  const [expanded, setExpanded] = useState<string[]>([]);

  const groups = useMemo<GradeGroup[]>(() => {
    const map = new Map<string, ClassRow[]>();
    classes.forEach((cls) => {
      const list = map.get(cls.grade);
      if (list) {
        list.push(cls);
      } else {
        map.set(cls.grade, [cls]);
      }
    });
    return Array.from(map.entries()).map(([grade, sections]) => ({
      grade,
      sections,
      totalStudents: sections.reduce((sum, s) => sum + s.students, 0),
    }));
  }, [classes]);

  const toggleExpand = (grade: string) => {
    setExpanded((prev) =>
      prev.includes(grade) ? prev.filter((g) => g !== grade) : [...prev, grade]
    );
  };

  const handleAdd = () => {
    setEditing(null);
    setForm(emptyForm);
    setOpenDialog(true);
  };

  const handleEdit = (row: ClassRow) => {
    setEditing(row);
    setForm({
      name: row.name,
      grade: row.grade,
      section: row.section,
      teacher: row.teacher,
      students: String(row.students),
      room: row.room,
    });
    setOpenDialog(true);
  };

  const handleDelete = (id: number) => {
    setClasses((prev) => prev.filter((c) => c.id !== id));
    toast.success('Class deleted');
  };

  const isValid = form.name.trim() !== '' && form.grade.trim() !== '' && form.section.trim() !== '';

  const handleSave = () => {
    if (!isValid) return;
    const students = Number(form.students) || 0;
    if (editing) {
      setClasses((prev) =>
        prev.map((c) =>
          c.id === editing.id
            ? { ...c, name: form.name, grade: form.grade, section: form.section, teacher: form.teacher, students, room: form.room }
            : c
        )
      );
      toast.success('Class updated');
    } else {
      const newRow: ClassRow = {
        id: Date.now(),
        name: form.name,
        grade: form.grade,
        section: form.section,
        teacher: form.teacher,
        students,
        room: form.room,
      };
      setClasses((prev) => [...prev, newRow]);
      toast.success('Class added');
    }
    setOpenDialog(false);
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: { xs: 'flex-start', sm: 'center' }, flexDirection: { xs: 'column', sm: 'row' }, gap: 2, mb: 4 }}>
        <Box>
          <Typography variant="h4" component="h1" gutterBottom fontWeight="bold" sx={{ color: NAVY }}>
            Classes Management
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Manage class sections, divisions, and academic groups.
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={handleAdd}
          sx={{ bgcolor: PRIMARY, '&:hover': { bgcolor: NAVY }, px: 3, whiteSpace: 'nowrap' }}
        >
          Add Class
        </Button>
      </Box>

      <Card sx={{ borderRadius: 2, boxShadow: '0 2px 12px rgba(10, 46, 82, 0.08)', border: '1px solid #eef2f6' }}>
        {groups.length === 0 ? (
          <Box sx={{ textAlign: 'center', py: 8, px: 3 }}>
            <ClassOutlined sx={{ fontSize: 64, color: PRIMARY, opacity: 0.4, mb: 2 }} />
            <Typography variant="h6" fontWeight="bold" sx={{ color: NAVY }} gutterBottom>
              No classes yet
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Get started by creating your first class.
            </Typography>
            <Button variant="contained" startIcon={<Add />} onClick={handleAdd} sx={{ bgcolor: PRIMARY, '&:hover': { bgcolor: NAVY } }}>
              Add Class
            </Button>
          </Box>
        ) : (
          <TableContainer>
            <Table sx={{ minWidth: 700 }}>
              <TableHead>
                <TableRow sx={{ backgroundColor: 'rgba(11, 95, 176, 0.05)' }}>
                  <TableCell sx={{ fontWeight: 'bold', color: NAVY }}>Class</TableCell>
                  <TableCell sx={{ fontWeight: 'bold', color: NAVY }}>Sections</TableCell>
                  <TableCell sx={{ fontWeight: 'bold', color: NAVY }}>Total Students</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 'bold', color: NAVY }} />
                </TableRow>
              </TableHead>
              <TableBody>
                {groups.map((group) => {
                  const isOpen = expanded.includes(group.grade);
                  return (
                    <React.Fragment key={group.grade}>
                      <TableRow
                        hover
                        onClick={() => toggleExpand(group.grade)}
                        sx={{ cursor: 'pointer', '& > *': { borderBottom: isOpen ? 'unset' : undefined } }}
                      >
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                            <Avatar sx={{ bgcolor: PRIMARY }}>
                              <School />
                            </Avatar>
                            <Typography variant="subtitle2" fontWeight="bold">
                              {group.grade}
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Chip
                            label={`${group.sections.length} ${group.sections.length === 1 ? 'section' : 'sections'}`}
                            sx={{ bgcolor: PRIMARY, color: 'white', fontWeight: 'bold' }}
                          />
                        </TableCell>
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <People sx={{ color: PRIMARY, fontSize: 18 }} />
                            <Typography variant="body2" fontWeight="bold">
                              {group.totalStudents}
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell align="right">
                          <IconButton
                            size="small"
                            aria-label={isOpen ? 'Collapse' : 'Expand'}
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleExpand(group.grade);
                            }}
                            sx={{ color: NAVY }}
                          >
                            {isOpen ? <ExpandLess /> : <ExpandMore />}
                          </IconButton>
                        </TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell sx={{ py: 0, borderBottom: isOpen ? undefined : 'none' }} colSpan={4}>
                          <Collapse in={isOpen} timeout="auto" unmountOnExit>
                            <Box sx={{ my: 2, mx: { xs: 0, sm: 2 } }}>
                              <Table size="small" sx={{ bgcolor: 'rgba(11, 95, 176, 0.03)', borderRadius: 1 }}>
                                <TableHead>
                                  <TableRow>
                                    <TableCell sx={{ fontWeight: 'bold', color: NAVY }}>Section</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold', color: NAVY }}>Class Teacher</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold', color: NAVY }}>Students</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold', color: NAVY }}>Room</TableCell>
                                    <TableCell align="right" sx={{ fontWeight: 'bold', color: NAVY }}>Actions</TableCell>
                                  </TableRow>
                                </TableHead>
                                <TableBody>
                                  {group.sections.map((sec) => (
                                    <TableRow key={sec.id} hover>
                                      <TableCell>
                                        <Chip
                                          label={`Section ${sec.section}`}
                                          size="small"
                                          variant="outlined"
                                          sx={{ borderColor: PRIMARY, color: NAVY, fontWeight: 'bold' }}
                                        />
                                      </TableCell>
                                      <TableCell>{sec.teacher || '-'}</TableCell>
                                      <TableCell>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                          <People sx={{ color: PRIMARY, fontSize: 16 }} />
                                          <Typography variant="body2" fontWeight="bold">
                                            {sec.students}
                                          </Typography>
                                        </Box>
                                      </TableCell>
                                      <TableCell>{sec.room || '-'}</TableCell>
                                      <TableCell align="right">
                                        <IconButton size="small" onClick={() => handleEdit(sec)} sx={{ color: PRIMARY }}>
                                          <Edit fontSize="small" />
                                        </IconButton>
                                        <IconButton size="small" onClick={() => handleDelete(sec.id)} color="error">
                                          <Delete fontSize="small" />
                                        </IconButton>
                                      </TableCell>
                                    </TableRow>
                                  ))}
                                </TableBody>
                              </Table>
                            </Box>
                          </Collapse>
                        </TableCell>
                      </TableRow>
                    </React.Fragment>
                  );
                })}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Card>

      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 'bold', color: NAVY }}>
          {editing ? 'Edit Class' : 'Add New Class'}
        </DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' }, gap: 2, mt: 1 }}>
            <Box sx={{ gridColumn: { xs: '1', sm: '1 / -1' } }}>
              <TextField
                fullWidth
                label="Class Name"
                placeholder="Grade 10 - A"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
                error={form.name.trim() === ''}
                helperText={form.name.trim() === '' ? 'Required' : ' '}
              />
            </Box>
            <TextField
              fullWidth
              label="Grade"
              placeholder="Grade 10"
              value={form.grade}
              onChange={(e) => setForm({ ...form, grade: e.target.value })}
              required
              error={form.grade.trim() === ''}
              helperText={form.grade.trim() === '' ? 'Required' : ' '}
            />
            <TextField
              fullWidth
              label="Section"
              placeholder="A"
              value={form.section}
              onChange={(e) => setForm({ ...form, section: e.target.value })}
              required
              error={form.section.trim() === ''}
              helperText={form.section.trim() === '' ? 'Required' : ' '}
            />
            <TextField
              fullWidth
              label="Class Teacher"
              value={form.teacher}
              onChange={(e) => setForm({ ...form, teacher: e.target.value })}
            />
            <TextField
              fullWidth
              label="Number of Students"
              type="number"
              value={form.students}
              onChange={(e) => setForm({ ...form, students: e.target.value })}
            />
            <Box sx={{ gridColumn: { xs: '1', sm: '1 / -1' } }}>
              <TextField
                fullWidth
                label="Room"
                placeholder="Room 201"
                value={form.room}
                onChange={(e) => setForm({ ...form, room: e.target.value })}
              />
            </Box>
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleSave} disabled={!isValid} sx={{ bgcolor: PRIMARY, '&:hover': { bgcolor: NAVY } }}>
            {editing ? 'Update' : 'Add'} Class
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default ClassesManagement;
