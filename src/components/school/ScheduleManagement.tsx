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
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
import {
  Add,
  Edit,
  Delete,
  AccessTime,
  EventNote,
} from '@mui/icons-material';
import { toast } from 'react-hot-toast';
import { BRAND } from '../../config/brandColors';

const PRIMARY = BRAND.blue;
const NAVY = BRAND.navy;
const GOLD = BRAND.gold;

const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];

interface ScheduleRow {
  id: number;
  day: string;
  timeSlot: string;
  className: string;
  subject: string;
  teacher: string;
  room: string;
}

const initialSchedule: ScheduleRow[] = [
  { id: 1, day: 'Monday', timeSlot: '09:00 - 10:00', className: 'Grade 10 - A', subject: 'Mathematics', teacher: 'Sarah Williams', room: 'Room 201' },
  { id: 2, day: 'Monday', timeSlot: '10:00 - 11:00', className: 'Grade 10 - A', subject: 'Physics', teacher: 'Mike Johnson', room: 'Lab 1' },
  { id: 3, day: 'Tuesday', timeSlot: '09:00 - 10:00', className: 'Grade 9 - B', subject: 'English', teacher: 'David Lee', room: 'Room 106' },
  { id: 4, day: 'Tuesday', timeSlot: '11:00 - 12:00', className: 'Grade 9 - A', subject: 'Biology', teacher: 'Priya Sharma', room: 'Lab 2' },
  { id: 5, day: 'Wednesday', timeSlot: '09:00 - 10:00', className: 'Grade 8 - A', subject: 'History', teacher: 'Robert Brown', room: 'Room 011' },
  { id: 6, day: 'Wednesday', timeSlot: '10:00 - 11:00', className: 'Grade 10 - B', subject: 'Chemistry', teacher: 'Emily Carter', room: 'Lab 1' },
  { id: 7, day: 'Thursday', timeSlot: '12:00 - 13:00', className: 'Grade 10 - A', subject: 'Computer Science', teacher: 'James Miller', room: 'Lab 3' },
  { id: 8, day: 'Friday', timeSlot: '09:00 - 10:00', className: 'Grade 8 - B', subject: 'Geography', teacher: 'Anna Davis', room: 'Room 012' },
];

const emptyForm = { day: 'Monday', timeSlot: '', className: '', subject: '', teacher: '', room: '' };

const dayColor = (day: string) =>
  ({
    Monday: PRIMARY,
    Tuesday: GOLD,
    Wednesday: NAVY,
    Thursday: PRIMARY,
    Friday: GOLD,
  }[day] || PRIMARY);

const ScheduleManagement: React.FC = () => {
  const [schedule, setSchedule] = useState<ScheduleRow[]>(initialSchedule);
  const [openDialog, setOpenDialog] = useState(false);
  const [editing, setEditing] = useState<ScheduleRow | null>(null);
  const [form, setForm] = useState<{ [k: string]: string }>(emptyForm);

  const handleAdd = () => {
    setEditing(null);
    setForm(emptyForm);
    setOpenDialog(true);
  };

  const handleEdit = (row: ScheduleRow) => {
    setEditing(row);
    setForm({
      day: row.day,
      timeSlot: row.timeSlot,
      className: row.className,
      subject: row.subject,
      teacher: row.teacher,
      room: row.room,
    });
    setOpenDialog(true);
  };

  const handleDelete = (id: number) => {
    setSchedule((prev) => prev.filter((s) => s.id !== id));
    toast.success('Schedule entry deleted');
  };

  const isValid = form.day.trim() !== '' && form.timeSlot.trim() !== '' && form.className.trim() !== '' && form.subject.trim() !== '';

  const handleSave = () => {
    if (!isValid) return;
    if (editing) {
      setSchedule((prev) =>
        prev.map((s) =>
          s.id === editing.id
            ? { ...s, day: form.day, timeSlot: form.timeSlot, className: form.className, subject: form.subject, teacher: form.teacher, room: form.room }
            : s
        )
      );
      toast.success('Schedule entry updated');
    } else {
      const newRow: ScheduleRow = {
        id: Date.now(),
        day: form.day,
        timeSlot: form.timeSlot,
        className: form.className,
        subject: form.subject,
        teacher: form.teacher,
        room: form.room,
      };
      setSchedule((prev) => [...prev, newRow]);
      toast.success('Schedule entry added');
    }
    setOpenDialog(false);
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: { xs: 'flex-start', sm: 'center' }, flexDirection: { xs: 'column', sm: 'row' }, gap: 2, mb: 4 }}>
        <Box>
          <Typography variant="h4" component="h1" gutterBottom fontWeight="bold" sx={{ color: NAVY }}>
            Schedule Management
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Set up class timetables, time slots, and weekly schedules.
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={handleAdd}
          sx={{ bgcolor: PRIMARY, '&:hover': { bgcolor: NAVY }, px: 3, whiteSpace: 'nowrap' }}
        >
          Add Schedule Entry
        </Button>
      </Box>

      <Card sx={{ borderRadius: 2, boxShadow: '0 2px 12px rgba(10, 46, 82, 0.08)', border: '1px solid #eef2f6' }}>
        {schedule.length === 0 ? (
          <Box sx={{ textAlign: 'center', py: 8, px: 3 }}>
            <EventNote sx={{ fontSize: 64, color: PRIMARY, opacity: 0.4, mb: 2 }} />
            <Typography variant="h6" fontWeight="bold" sx={{ color: NAVY }} gutterBottom>
              No schedule entries yet
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Get started by adding your first timetable entry.
            </Typography>
            <Button variant="contained" startIcon={<Add />} onClick={handleAdd} sx={{ bgcolor: PRIMARY, '&:hover': { bgcolor: NAVY } }}>
              Add Schedule Entry
            </Button>
          </Box>
        ) : (
          <TableContainer>
            <Table sx={{ minWidth: 800 }}>
              <TableHead>
                <TableRow sx={{ backgroundColor: 'rgba(11, 95, 176, 0.05)' }}>
                  <TableCell sx={{ fontWeight: 'bold', color: NAVY }}>Day</TableCell>
                  <TableCell sx={{ fontWeight: 'bold', color: NAVY }}>Time Slot</TableCell>
                  <TableCell sx={{ fontWeight: 'bold', color: NAVY }}>Class</TableCell>
                  <TableCell sx={{ fontWeight: 'bold', color: NAVY }}>Subject</TableCell>
                  <TableCell sx={{ fontWeight: 'bold', color: NAVY }}>Teacher</TableCell>
                  <TableCell sx={{ fontWeight: 'bold', color: NAVY }}>Room</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 'bold', color: NAVY }}>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {schedule.map((entry) => (
                  <TableRow key={entry.id} hover>
                    <TableCell>
                      <Chip label={entry.day} size="small" sx={{ bgcolor: dayColor(entry.day), color: 'white', fontWeight: 'bold' }} />
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <AccessTime sx={{ color: PRIMARY, fontSize: 18 }} />
                        <Typography variant="body2">{entry.timeSlot}</Typography>
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Avatar sx={{ bgcolor: PRIMARY, width: 32, height: 32, fontSize: 14 }}>
                          {entry.className.replace(/[^0-9A-Z]/gi, '').slice(0, 2)}
                        </Avatar>
                        <Typography variant="body2" fontWeight="bold">{entry.className}</Typography>
                      </Box>
                    </TableCell>
                    <TableCell>{entry.subject}</TableCell>
                    <TableCell>{entry.teacher || '-'}</TableCell>
                    <TableCell>{entry.room || '-'}</TableCell>
                    <TableCell align="right">
                      <IconButton size="small" onClick={() => handleEdit(entry)} sx={{ color: PRIMARY }}>
                        <Edit fontSize="small" />
                      </IconButton>
                      <IconButton size="small" onClick={() => handleDelete(entry.id)} color="error">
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
          {editing ? 'Edit Schedule Entry' : 'Add Schedule Entry'}
        </DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' }, gap: 2, mt: 1 }}>
            <FormControl fullWidth>
              <InputLabel>Day</InputLabel>
              <Select
                value={form.day}
                label="Day"
                onChange={(e) => setForm({ ...form, day: e.target.value })}
              >
                {WEEKDAYS.map((d) => (
                  <MenuItem key={d} value={d}>{d}</MenuItem>
                ))}
              </Select>
            </FormControl>
            <TextField
              fullWidth
              label="Time Slot"
              placeholder="09:00 - 10:00"
              value={form.timeSlot}
              onChange={(e) => setForm({ ...form, timeSlot: e.target.value })}
              required
              error={form.timeSlot.trim() === ''}
              helperText={form.timeSlot.trim() === '' ? 'Required' : ' '}
            />
            <TextField
              fullWidth
              label="Class"
              placeholder="Grade 10 - A"
              value={form.className}
              onChange={(e) => setForm({ ...form, className: e.target.value })}
              required
              error={form.className.trim() === ''}
              helperText={form.className.trim() === '' ? 'Required' : ' '}
            />
            <TextField
              fullWidth
              label="Subject"
              placeholder="Mathematics"
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              required
              error={form.subject.trim() === ''}
              helperText={form.subject.trim() === '' ? 'Required' : ' '}
            />
            <TextField
              fullWidth
              label="Teacher"
              value={form.teacher}
              onChange={(e) => setForm({ ...form, teacher: e.target.value })}
            />
            <TextField
              fullWidth
              label="Room"
              placeholder="Room 201"
              value={form.room}
              onChange={(e) => setForm({ ...form, room: e.target.value })}
            />
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleSave} disabled={!isValid} sx={{ bgcolor: PRIMARY, '&:hover': { bgcolor: NAVY } }}>
            {editing ? 'Update' : 'Add'} Entry
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default ScheduleManagement;
