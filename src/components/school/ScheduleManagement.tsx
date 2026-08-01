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
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Divider,
  Stack,
} from '@mui/material';
import {
  Add,
  Edit,
  Delete,
  AccessTime,
  EventNote,
  EventAvailable,
} from '@mui/icons-material';
import { toast } from 'react-hot-toast';
import { BRAND } from '../../config/brandColors';

const PRIMARY = BRAND.blue;
const NAVY = BRAND.navy;
const GOLD = BRAND.gold;

const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const SECTIONS = ['A', 'B', 'C', 'D'];

interface ScheduleRow {
  id: number;
  day: string;
  timeSlot: string;
  className: string;
  section: string;
  subject: string;
  teacher: string;
  room: string;
}

// Derive a sensible section letter from an existing className like "Grade 10 - A".
const sectionFromClassName = (className: string): string => {
  const match = className.match(/-\s*([A-D])\s*$/i);
  return match ? match[1].toUpperCase() : 'A';
};

const initialSchedule: ScheduleRow[] = [
  { id: 1, day: 'Monday', timeSlot: '09:00 - 10:00', className: 'Grade 10 - A', section: 'A', subject: 'Mathematics', teacher: 'Anika Rao', room: 'Room 201' },
  { id: 2, day: 'Monday', timeSlot: '10:00 - 11:00', className: 'Grade 10 - A', section: 'A', subject: 'Physics', teacher: 'Arjun Sharma', room: 'Lab 1' },
  { id: 3, day: 'Tuesday', timeSlot: '09:00 - 10:00', className: 'Grade 9 - B', section: 'B', subject: 'English', teacher: 'Reyansh Verma', room: 'Room 106' },
  { id: 4, day: 'Tuesday', timeSlot: '11:00 - 12:00', className: 'Grade 9 - A', section: 'A', subject: 'Biology', teacher: 'Priya Sharma', room: 'Lab 2' },
  { id: 5, day: 'Wednesday', timeSlot: '09:00 - 10:00', className: 'Grade 8 - A', section: 'A', subject: 'History', teacher: 'Vihaan Malhotra', room: 'Room 011' },
  { id: 6, day: 'Wednesday', timeSlot: '10:00 - 11:00', className: 'Grade 10 - B', section: 'B', subject: 'Chemistry', teacher: 'Kiara Joshi', room: 'Lab 1' },
  { id: 7, day: 'Thursday', timeSlot: '12:00 - 13:00', className: 'Grade 10 - A', section: 'A', subject: 'Computer Science', teacher: 'Kavya Nair', room: 'Lab 3' },
  { id: 8, day: 'Friday', timeSlot: '09:00 - 10:00', className: 'Grade 8 - B', section: 'B', subject: 'Geography', teacher: 'Rohit Verma', room: 'Room 012' },
];

const emptyForm = { day: 'Monday', timeSlot: '', className: '', section: 'A', subject: '', teacher: '', room: '' };

const ALL_CLASSES = 'All Classes';
const ALL_SECTIONS = 'All Sections';
const ALL_TEACHERS = 'All Teachers';

const dayColor = (day: string) =>
  ({
    Monday: PRIMARY,
    Tuesday: GOLD,
    Wednesday: NAVY,
    Thursday: PRIMARY,
    Friday: GOLD,
  }[day] || PRIMARY);

// Default to today's weekday name; fall back to Monday on weekends.
const todayWeekday = (): string => {
  const names = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const name = names[new Date().getDay()];
  return WEEKDAYS.includes(name) ? name : 'Monday';
};

const ScheduleManagement: React.FC = () => {
  const [schedule, setSchedule] = useState<ScheduleRow[]>(initialSchedule);
  const [openDialog, setOpenDialog] = useState(false);
  const [editing, setEditing] = useState<ScheduleRow | null>(null);
  const [form, setForm] = useState<{ [k: string]: string }>(emptyForm);

  // Filter state
  const [dayFilter, setDayFilter] = useState<string>(todayWeekday());
  const [classFilter, setClassFilter] = useState<string>(ALL_CLASSES);
  const [sectionFilter, setSectionFilter] = useState<string>(ALL_SECTIONS);
  const [teacherFilter, setTeacherFilter] = useState<string>(ALL_TEACHERS);
  const [showFreeTeachers, setShowFreeTeachers] = useState(false);

  const distinctClasses = useMemo(
    () => Array.from(new Set(schedule.map((s) => s.className))).sort(),
    [schedule]
  );

  const distinctTeachers = useMemo(
    () => Array.from(new Set(schedule.map((s) => s.teacher).filter((t) => t.trim() !== ''))).sort(),
    [schedule]
  );

  const distinctSlots = useMemo(
    () => Array.from(new Set(schedule.map((s) => s.timeSlot).filter((t) => t.trim() !== ''))).sort(),
    [schedule]
  );

  const filteredSchedule = useMemo(
    () =>
      schedule.filter((s) => {
        if (s.day !== dayFilter) return false;
        if (classFilter !== ALL_CLASSES && s.className !== classFilter) return false;
        if (sectionFilter !== ALL_SECTIONS && s.section !== sectionFilter) return false;
        if (teacherFilter !== ALL_TEACHERS && s.teacher !== teacherFilter) return false;
        return true;
      }),
    [schedule, dayFilter, classFilter, sectionFilter, teacherFilter]
  );

  // For the selected day, compute each teacher's free time slots.
  const freeSlotsByTeacher = useMemo(() => {
    return distinctTeachers.map((teacher) => {
      const freeSlots = distinctSlots.filter(
        (slot) =>
          !schedule.some(
            (s) => s.day === dayFilter && s.timeSlot === slot && s.teacher === teacher
          )
      );
      return { teacher, freeSlots };
    });
  }, [distinctTeachers, distinctSlots, schedule, dayFilter]);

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
      section: row.section,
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

  const isValid =
    form.day.trim() !== '' &&
    form.timeSlot.trim() !== '' &&
    form.className.trim() !== '' &&
    form.section.trim() !== '' &&
    form.subject.trim() !== '';

  const handleSave = () => {
    if (!isValid) return;
    if (editing) {
      setSchedule((prev) =>
        prev.map((s) =>
          s.id === editing.id
            ? { ...s, day: form.day, timeSlot: form.timeSlot, className: form.className, section: form.section, subject: form.subject, teacher: form.teacher, room: form.room }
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
        section: form.section,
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

      {/* Filter bar */}
      <Card sx={{ borderRadius: 2, boxShadow: '0 2px 12px rgba(10, 46, 82, 0.08)', border: '1px solid #eef2f6', p: 2.5, mb: 3 }}>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, alignItems: 'center' }}>
          <FormControl size="small" sx={{ minWidth: 150 }}>
            <InputLabel>Day</InputLabel>
            <Select value={dayFilter} label="Day" onChange={(e) => setDayFilter(e.target.value)}>
              {WEEKDAYS.map((d) => (
                <MenuItem key={d} value={d}>{d}</MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl size="small" sx={{ minWidth: 160 }}>
            <InputLabel>Class</InputLabel>
            <Select value={classFilter} label="Class" onChange={(e) => setClassFilter(e.target.value)}>
              <MenuItem value={ALL_CLASSES}>{ALL_CLASSES}</MenuItem>
              {distinctClasses.map((c) => (
                <MenuItem key={c} value={c}>{c}</MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl size="small" sx={{ minWidth: 150 }}>
            <InputLabel>Section</InputLabel>
            <Select value={sectionFilter} label="Section" onChange={(e) => setSectionFilter(e.target.value)}>
              <MenuItem value={ALL_SECTIONS}>{ALL_SECTIONS}</MenuItem>
              {SECTIONS.map((s) => (
                <MenuItem key={s} value={s}>{s}</MenuItem>
              ))}
            </Select>
          </FormControl>

          <FormControl size="small" sx={{ minWidth: 180 }}>
            <InputLabel>Teacher</InputLabel>
            <Select value={teacherFilter} label="Teacher" onChange={(e) => setTeacherFilter(e.target.value)}>
              <MenuItem value={ALL_TEACHERS}>{ALL_TEACHERS}</MenuItem>
              {distinctTeachers.map((t) => (
                <MenuItem key={t} value={t}>{t}</MenuItem>
              ))}
            </Select>
          </FormControl>

          <Box sx={{ flexGrow: 1 }} />

          <Button
            variant="outlined"
            startIcon={<EventAvailable />}
            onClick={() => setShowFreeTeachers((v) => !v)}
            sx={{ color: PRIMARY, borderColor: PRIMARY, whiteSpace: 'nowrap', '&:hover': { borderColor: NAVY, bgcolor: 'rgba(11, 95, 176, 0.04)' } }}
          >
            {showFreeTeachers ? 'Hide free teachers' : 'Show free teachers'}
          </Button>
        </Box>
      </Card>

      {/* Free teachers panel */}
      {showFreeTeachers && (
        <Card sx={{ borderRadius: 2, boxShadow: '0 2px 12px rgba(10, 46, 82, 0.08)', border: '1px solid #eef2f6', p: 3, mb: 3 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
            <EventAvailable sx={{ color: PRIMARY }} />
            <Typography variant="h6" fontWeight="bold" sx={{ color: NAVY }}>
              Free teacher slots
            </Typography>
            <Chip label={dayFilter} size="small" sx={{ bgcolor: dayColor(dayFilter), color: 'white', fontWeight: 'bold' }} />
          </Box>
          <Divider sx={{ mb: 2 }} />
          {freeSlotsByTeacher.length === 0 ? (
            <Typography variant="body2" color="text.secondary">
              No teachers in the schedule yet.
            </Typography>
          ) : (
            <Stack spacing={2}>
              {freeSlotsByTeacher.map(({ teacher, freeSlots }) => (
                <Box key={teacher} sx={{ display: 'flex', alignItems: 'flex-start', gap: 2, flexWrap: 'wrap' }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, minWidth: 200 }}>
                    <Avatar sx={{ bgcolor: NAVY, width: 32, height: 32, fontSize: 13 }}>
                      {teacher.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase()}
                    </Avatar>
                    <Typography variant="body2" fontWeight="bold">{teacher}</Typography>
                  </Box>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, flex: 1 }}>
                    {freeSlots.length === 0 ? (
                      <Chip label="Fully booked" size="small" color="error" variant="outlined" />
                    ) : (
                      freeSlots.map((slot) => (
                        <Chip
                          key={slot}
                          label={slot}
                          size="small"
                          icon={<AccessTime sx={{ fontSize: 14 }} />}
                          sx={{ bgcolor: 'rgba(11, 95, 176, 0.08)', color: NAVY, fontWeight: 500 }}
                        />
                      ))
                    )}
                  </Box>
                </Box>
              ))}
            </Stack>
          )}
        </Card>
      )}

      <Card sx={{ borderRadius: 2, boxShadow: '0 2px 12px rgba(10, 46, 82, 0.08)', border: '1px solid #eef2f6' }}>
        {filteredSchedule.length === 0 ? (
          <Box sx={{ textAlign: 'center', py: 8, px: 3 }}>
            <EventNote sx={{ fontSize: 64, color: PRIMARY, opacity: 0.4, mb: 2 }} />
            <Typography variant="h6" fontWeight="bold" sx={{ color: NAVY }} gutterBottom>
              {schedule.length === 0 ? 'No schedule entries yet' : 'No entries match these filters'}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              {schedule.length === 0
                ? 'Get started by adding your first timetable entry.'
                : `Nothing scheduled for ${dayFilter} with the current filters.`}
            </Typography>
            <Button variant="contained" startIcon={<Add />} onClick={handleAdd} sx={{ bgcolor: PRIMARY, '&:hover': { bgcolor: NAVY } }}>
              Add Schedule Entry
            </Button>
          </Box>
        ) : (
          <TableContainer>
            <Table sx={{ minWidth: 880 }}>
              <TableHead>
                <TableRow sx={{ backgroundColor: 'rgba(11, 95, 176, 0.05)' }}>
                  <TableCell sx={{ fontWeight: 'bold', color: NAVY }}>Day</TableCell>
                  <TableCell sx={{ fontWeight: 'bold', color: NAVY }}>Time Slot</TableCell>
                  <TableCell sx={{ fontWeight: 'bold', color: NAVY }}>Class</TableCell>
                  <TableCell sx={{ fontWeight: 'bold', color: NAVY }}>Section</TableCell>
                  <TableCell sx={{ fontWeight: 'bold', color: NAVY }}>Subject</TableCell>
                  <TableCell sx={{ fontWeight: 'bold', color: NAVY }}>Teacher</TableCell>
                  <TableCell sx={{ fontWeight: 'bold', color: NAVY }}>Room</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 'bold', color: NAVY }}>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredSchedule.map((entry) => (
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
                    <TableCell>
                      <Chip label={entry.section} size="small" variant="outlined" sx={{ borderColor: PRIMARY, color: PRIMARY, fontWeight: 'bold' }} />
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
              onChange={(e) => {
                const value = e.target.value;
                setForm({ ...form, className: value, section: sectionFromClassName(value) });
              }}
              required
              error={form.className.trim() === ''}
              helperText={form.className.trim() === '' ? 'Required' : ' '}
            />
            <FormControl fullWidth>
              <InputLabel>Section</InputLabel>
              <Select
                value={form.section}
                label="Section"
                onChange={(e) => setForm({ ...form, section: e.target.value })}
              >
                {SECTIONS.map((s) => (
                  <MenuItem key={s} value={s}>{s}</MenuItem>
                ))}
              </Select>
            </FormControl>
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
