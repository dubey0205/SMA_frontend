import React, { useMemo, useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormControlLabel,
  FormGroup,
  Checkbox,
  Switch,
  Button,
  Chip,
  Stack,
  Divider,
  Alert,
  OutlinedInput,
  IconButton,
  Tooltip,
} from '@mui/material';
import type { SelectChangeEvent } from '@mui/material';
import {
  Campaign,
  People,
  School,
  FamilyRestroom,
  Delete,
  Send,
  CheckCircle,
  MarkEmailRead,
  ErrorOutline,
} from '@mui/icons-material';
import { alpha } from '@mui/material/styles';
import { toast } from 'react-hot-toast';
import { useNotifications, estimateAudience } from '../../contexts/NotificationContext';
import type {
  NotificationType,
  NotificationPriority,
  AudienceGroup,
  NotificationInput,
} from '../../contexts/NotificationContext';

const TYPE_OPTIONS: NotificationType[] = ['Event', 'Exam', 'PTM', 'Holiday', 'Activity', 'Announcement'];
const PRIORITY_OPTIONS: NotificationPriority[] = ['low', 'normal', 'high'];
const AUDIENCE_OPTIONS: AudienceGroup[] = ['Students', 'Parents', 'Teachers'];
const CLASS_OPTIONS = ['Grade 6', 'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'];

const TEACHERS = [
  { id: 'tch-1', name: 'Priya Sharma' },
  { id: 'tch-2', name: 'Rahul Deshpande' },
  { id: 'tch-3', name: 'Meera Krishnan' },
  { id: 'tch-4', name: 'Arjun Reddy' },
  { id: 'tch-5', name: 'Priya Sharma' },
];
const TEACHER_NAME_BY_ID = TEACHERS.reduce<Record<string, string>>((acc, t) => {
  acc[t.id] = t.name;
  return acc;
}, {});

const priorityColor = (p: NotificationPriority): 'default' | 'info' | 'error' => {
  switch (p) {
    case 'high':
      return 'error';
    case 'normal':
      return 'info';
    case 'low':
    default:
      return 'default';
  }
};

const typeColor = (
  t: NotificationType
): 'primary' | 'secondary' | 'warning' | 'success' | 'info' | 'error' | 'default' => {
  switch (t) {
    case 'Event':
      return 'primary';
    case 'Exam':
      return 'error';
    case 'PTM':
      return 'secondary';
    case 'Holiday':
      return 'success';
    case 'Activity':
      return 'warning';
    case 'Announcement':
    default:
      return 'info';
  }
};

const formatDate = (value: string) => {
  try {
    const parsed = new Date(value);
    if (Number.isNaN(parsed.getTime())) return value;
    return parsed.toLocaleString();
  } catch {
    return value;
  }
};

interface StatTileProps {
  label: string;
  value: number;
  icon: React.ReactNode;
  color: string;
}

const StatTile: React.FC<StatTileProps> = ({ label, value, icon, color }) => (
  <Box sx={{ flex: '1 1 140px', minWidth: 0 }}>
    <Box
      sx={{
        p: 2,
        borderRadius: 2,
        border: '1px solid',
        borderColor: 'divider',
        bgcolor: alpha(color, 0.06),
        height: '100%',
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
        <Box
          sx={{
            width: 32,
            height: 32,
            borderRadius: 1.5,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            bgcolor: alpha(color, 0.14),
            color,
          }}
        >
          {icon}
        </Box>
        <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 600 }}>
          {label}
        </Typography>
      </Box>
      <Typography variant="h5" fontWeight="bold">
        {value.toLocaleString()}
      </Typography>
    </Box>
  </Box>
);

interface MiniStatProps {
  label: string;
  value: number;
  color: string;
  icon: React.ReactNode;
}

const MiniStat: React.FC<MiniStatProps> = ({ label, value, color, icon }) => (
  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color }}>
    {icon}
    <Typography variant="body2" sx={{ fontWeight: 700, color: 'inherit' }}>
      {value.toLocaleString()}
    </Typography>
    <Typography variant="caption" color="text.secondary">
      {label}
    </Typography>
  </Box>
);

const EMPTY_FORM: NotificationInput = {
  title: '',
  description: '',
  type: 'Event',
  priority: 'normal',
  audience: [],
  classes: [],
  teacherInvolved: false,
  teacherIds: [],
};

const NotificationManagement: React.FC = () => {
  const { notifications, publish, remove } = useNotifications();
  const [form, setForm] = useState<NotificationInput>(EMPTY_FORM);

  const estimate = useMemo(
    () =>
      estimateAudience({
        audience: form.audience,
        classes: form.classes,
        teacherInvolved: form.teacherInvolved,
        teacherIds: form.teacherIds,
      }),
    [form.audience, form.classes, form.teacherInvolved, form.teacherIds]
  );

  const toggleAudience = (group: AudienceGroup) => {
    setForm((prev) => ({
      ...prev,
      audience: prev.audience.includes(group)
        ? prev.audience.filter((a) => a !== group)
        : [...prev.audience, group],
    }));
  };

  const handleClassesChange = (event: SelectChangeEvent<string[]>) => {
    const value = event.target.value;
    setForm((prev) => ({
      ...prev,
      classes: typeof value === 'string' ? value.split(',') : value,
    }));
  };

  const handleTeachersChange = (event: SelectChangeEvent<string[]>) => {
    const value = event.target.value;
    setForm((prev) => ({
      ...prev,
      teacherIds: typeof value === 'string' ? value.split(',') : value,
    }));
  };

  const handleTeacherInvolvedChange = (checked: boolean) => {
    setForm((prev) => ({
      ...prev,
      teacherInvolved: checked,
      teacherIds: checked ? prev.teacherIds : [],
    }));
  };

  const handlePublish = () => {
    if (!form.title.trim()) {
      toast.error('Please enter a title');
      return;
    }
    if (!form.description.trim()) {
      toast.error('Please enter a description');
      return;
    }
    if (form.audience.length === 0) {
      toast.error('Select at least one target audience');
      return;
    }

    publish({
      ...form,
      title: form.title.trim(),
      description: form.description.trim(),
    });
    toast.success('Notification published');
    setForm(EMPTY_FORM);
  };

  return (
    <Box sx={{ p: { xs: 2, sm: 3 } }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
          Notifications &amp; Events
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Create and broadcast events, exams, holidays and announcements, then track their delivery.
        </Typography>
      </Box>

      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, mb: 4, alignItems: 'flex-start' }}>
        {/* Create form */}
        <Box sx={{ flex: '2 1 420px', minWidth: 0 }}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                <Campaign color="primary" />
                <Typography variant="h6" fontWeight="bold">
                  Create Notification
                </Typography>
              </Box>
              <Divider sx={{ mb: 3 }} />

              <Stack spacing={2.5}>
                <TextField
                  label="Title"
                  value={form.title}
                  onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
                  fullWidth
                  required
                />
                <TextField
                  label="Description"
                  value={form.description}
                  onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
                  fullWidth
                  required
                  multiline
                  minRows={3}
                />

                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
                  <FormControl sx={{ flex: '1 1 200px', minWidth: 0 }}>
                    <InputLabel>Type</InputLabel>
                    <Select
                      label="Type"
                      value={form.type}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, type: e.target.value as NotificationType }))
                      }
                    >
                      {TYPE_OPTIONS.map((t) => (
                        <MenuItem key={t} value={t}>
                          {t}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                  <FormControl sx={{ flex: '1 1 200px', minWidth: 0 }}>
                    <InputLabel>Priority</InputLabel>
                    <Select
                      label="Priority"
                      value={form.priority}
                      onChange={(e) =>
                        setForm((prev) => ({ ...prev, priority: e.target.value as NotificationPriority }))
                      }
                    >
                      {PRIORITY_OPTIONS.map((p) => (
                        <MenuItem key={p} value={p} sx={{ textTransform: 'capitalize' }}>
                          {p}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Box>

                <Box>
                  <Typography variant="subtitle2" fontWeight={600} gutterBottom>
                    Target Audience *
                  </Typography>
                  <FormGroup row>
                    {AUDIENCE_OPTIONS.map((group) => (
                      <FormControlLabel
                        key={group}
                        control={
                          <Checkbox
                            checked={form.audience.includes(group)}
                            onChange={() => toggleAudience(group)}
                          />
                        }
                        label={group}
                      />
                    ))}
                  </FormGroup>
                </Box>

                <FormControl fullWidth>
                  <InputLabel>Classes</InputLabel>
                  <Select
                    multiple
                    value={form.classes}
                    onChange={handleClassesChange}
                    input={<OutlinedInput label="Classes" />}
                    renderValue={(selected) =>
                      selected.length === 0 ? (
                        'All classes'
                      ) : (
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                          {selected.map((c) => (
                            <Chip key={c} label={c} size="small" />
                          ))}
                        </Box>
                      )
                    }
                  >
                    {CLASS_OPTIONS.map((c) => (
                      <MenuItem key={c} value={c}>
                        <Checkbox checked={form.classes.includes(c)} />
                        {c}
                      </MenuItem>
                    ))}
                  </Select>
                  <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5 }}>
                    Leave empty to target all classes.
                  </Typography>
                </FormControl>

                <Box>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={form.teacherInvolved}
                        onChange={(e) => handleTeacherInvolvedChange(e.target.checked)}
                      />
                    }
                    label="Teacher involved?"
                  />
                  {form.teacherInvolved && (
                    <FormControl fullWidth sx={{ mt: 1 }}>
                      <InputLabel>Teachers</InputLabel>
                      <Select
                        multiple
                        value={form.teacherIds}
                        onChange={handleTeachersChange}
                        input={<OutlinedInput label="Teachers" />}
                        renderValue={(selected) => (
                          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                            {selected.map((id) => (
                              <Chip key={id} label={TEACHER_NAME_BY_ID[id] ?? id} size="small" />
                            ))}
                          </Box>
                        )}
                      >
                        {TEACHERS.map((t) => (
                          <MenuItem key={t.id} value={t.id}>
                            <Checkbox checked={form.teacherIds.includes(t.id)} />
                            {t.name}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  )}
                </Box>

                <Box>
                  <Button
                    variant="contained"
                    size="large"
                    startIcon={<Send />}
                    onClick={handlePublish}
                    fullWidth
                  >
                    Publish
                  </Button>
                </Box>
              </Stack>
            </CardContent>
          </Card>
        </Box>

        {/* Live delivery analytics */}
        <Box sx={{ flex: '1 1 280px', minWidth: 0 }}>
          <Card sx={{ position: { lg: 'sticky' }, top: 16 }}>
            <CardContent>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                Live Delivery Estimate
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Updates as you configure the notification.
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
                <StatTile
                  label="Total Recipients"
                  value={estimate.recipients}
                  icon={<People fontSize="small" />}
                  color="#1E40AF"
                />
                <StatTile
                  label="Students"
                  value={estimate.students}
                  icon={<School fontSize="small" />}
                  color="#10b981"
                />
                <StatTile
                  label="Parents"
                  value={estimate.parents}
                  icon={<FamilyRestroom fontSize="small" />}
                  color="#f59e0b"
                />
                <StatTile
                  label="Teachers"
                  value={estimate.teachers}
                  icon={<School fontSize="small" />}
                  color="#6366f1"
                />
              </Box>
              {estimate.recipients === 0 && (
                <Alert severity="info" sx={{ mt: 2 }}>
                  Select a target audience to estimate reach.
                </Alert>
              )}
            </CardContent>
          </Card>
        </Box>
      </Box>

      {/* History */}
      <Card>
        <CardContent>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2, gap: 1 }}>
            <Typography variant="h6" fontWeight="bold">
              Notification History
            </Typography>
            <Chip label={`${notifications.length} total`} size="small" variant="outlined" />
          </Box>
          <Divider sx={{ mb: 2 }} />

          {notifications.length === 0 ? (
            <Box sx={{ textAlign: 'center', py: 6, color: 'text.secondary' }}>
              <Campaign sx={{ fontSize: 48, opacity: 0.3, mb: 1 }} />
              <Typography variant="body1">No notifications yet.</Typography>
              <Typography variant="body2">Published notifications will appear here.</Typography>
            </Box>
          ) : (
            <Stack spacing={2}>
              {notifications.map((n) => {
                const audienceSummary = n.audience.length > 0 ? n.audience.join(', ') : 'No audience';
                const classSummary = n.classes.length > 0 ? n.classes.join(', ') : 'All classes';
                return (
                  <Box
                    key={n.id}
                    sx={{
                      p: 2,
                      borderRadius: 2,
                      border: '1px solid',
                      borderColor: 'divider',
                    }}
                  >
                    <Box
                      sx={{
                        display: 'flex',
                        flexDirection: { xs: 'column', sm: 'row' },
                        justifyContent: 'space-between',
                        alignItems: { xs: 'flex-start', sm: 'center' },
                        gap: 1,
                        mb: 1,
                      }}
                    >
                      <Box sx={{ minWidth: 0 }}>
                        <Typography variant="subtitle1" fontWeight={700} noWrap>
                          {n.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {n.description}
                        </Typography>
                      </Box>
                      <Stack direction="row" spacing={1} alignItems="center" flexShrink={0}>
                        <Chip label={n.type} size="small" color={typeColor(n.type)} />
                        <Chip
                          label={n.priority}
                          size="small"
                          color={priorityColor(n.priority)}
                          sx={{ textTransform: 'capitalize' }}
                        />
                        <Tooltip title="Delete">
                          <IconButton size="small" color="error" onClick={() => remove(n.id)}>
                            <Delete fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </Stack>
                    </Box>

                    <Box
                      sx={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: { xs: 0.5, sm: 2 },
                        mb: 1.5,
                        color: 'text.secondary',
                      }}
                    >
                      <Typography variant="caption">
                        <strong>Audience:</strong> {audienceSummary}
                      </Typography>
                      <Typography variant="caption">
                        <strong>Classes:</strong> {classSummary}
                      </Typography>
                      {n.teacherInvolved && n.teacherIds.length > 0 && (
                        <Typography variant="caption">
                          <strong>Teachers:</strong>{' '}
                          {n.teacherIds.map((id) => TEACHER_NAME_BY_ID[id] ?? id).join(', ')}
                        </Typography>
                      )}
                      <Typography variant="caption">
                        <strong>Created:</strong> {formatDate(n.createdAt)}
                      </Typography>
                    </Box>

                    <Divider sx={{ mb: 1.5 }} />

                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: { xs: 2, sm: 3 } }}>
                      <MiniStat
                        label="Sent"
                        value={n.stats.sent}
                        color="#1E40AF"
                        icon={<Send sx={{ fontSize: 16 }} />}
                      />
                      <MiniStat
                        label="Delivered"
                        value={n.stats.delivered}
                        color="#10b981"
                        icon={<CheckCircle sx={{ fontSize: 16 }} />}
                      />
                      <MiniStat
                        label="Read"
                        value={n.stats.read}
                        color="#6366f1"
                        icon={<MarkEmailRead sx={{ fontSize: 16 }} />}
                      />
                      <MiniStat
                        label="Failed"
                        value={n.stats.failed}
                        color="#DC2626"
                        icon={<ErrorOutline sx={{ fontSize: 16 }} />}
                      />
                    </Box>
                  </Box>
                );
              })}
            </Stack>
          )}
        </CardContent>
      </Card>
    </Box>
  );
};

export default NotificationManagement;
