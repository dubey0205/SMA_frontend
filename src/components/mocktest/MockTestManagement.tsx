import { useMemo, useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  IconButton,
  Chip,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Checkbox,
  ListItemText,
  OutlinedInput,
  Radio,
  RadioGroup,
  FormControlLabel,
  Divider,
  Alert,
  Tooltip,
} from '@mui/material';
import type { SelectChangeEvent } from '@mui/material';
import {
  Add,
  Edit,
  Delete,
  Visibility,
  PublishOutlined,
  UnpublishedOutlined,
  DeleteOutline,
  EmojiEvents,
} from '@mui/icons-material';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
} from 'recharts';
import { toast } from 'react-hot-toast';
import { useMockTests } from '../../contexts/MockTestContext';
import type { MockTest, MockQuestion } from '../../contexts/MockTestContext';
import { BRAND } from '../../config/brandColors';

const CLASS_OPTIONS = ['Grade 6', 'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'];

const PRIMARY = BRAND.blue;
const NAVY = BRAND.navy;
const GOLD = BRAND.gold;

interface QuestionDraft {
  id: string;
  text: string;
  options: string[];
  correctIndex: number;
}

const emptyQuestion = (): QuestionDraft => ({
  id: `q-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
  text: '',
  options: ['', '', '', ''],
  correctIndex: 0,
});

const MockTestManagement = () => {
  const { tests, addTest, updateTest, removeTest, setPublished, resultsForTest, results } = useMockTests();

  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('');
  const [classes, setClasses] = useState<string[]>([]);
  const [durationMins, setDurationMins] = useState<number>(15);
  const [questions, setQuestions] = useState<QuestionDraft[]>([emptyQuestion()]);

  const [resultsDialogOpen, setResultsDialogOpen] = useState(false);
  const [resultsTest, setResultsTest] = useState<MockTest | null>(null);

  const resetForm = () => {
    setTitle('');
    setSubject('');
    setClasses([]);
    setDurationMins(15);
    setQuestions([emptyQuestion()]);
    setEditingId(null);
  };

  const openCreate = () => {
    resetForm();
    setDialogOpen(true);
  };

  const openEdit = (test: MockTest) => {
    setEditingId(test.id);
    setTitle(test.title);
    setSubject(test.subject);
    setClasses(test.classes);
    setDurationMins(test.durationMins);
    setQuestions(
      test.questions.map((q) => ({
        id: q.id,
        text: q.text,
        options: [...q.options, '', '', '', ''].slice(0, 4),
        correctIndex: q.correctIndex,
      }))
    );
    setDialogOpen(true);
  };

  const closeDialog = () => {
    setDialogOpen(false);
    resetForm();
  };

  const handleClassesChange = (event: SelectChangeEvent<string[]>) => {
    const value = event.target.value;
    setClasses(typeof value === 'string' ? value.split(',') : value);
  };

  const updateQuestion = (id: string, patch: Partial<QuestionDraft>) => {
    setQuestions((prev) => prev.map((q) => (q.id === id ? { ...q, ...patch } : q)));
  };

  const updateOption = (id: string, optIndex: number, value: string) => {
    setQuestions((prev) =>
      prev.map((q) =>
        q.id === id ? { ...q, options: q.options.map((o, i) => (i === optIndex ? value : o)) } : q
      )
    );
  };

  const addQuestion = () => setQuestions((prev) => [...prev, emptyQuestion()]);
  const removeQuestion = (id: string) =>
    setQuestions((prev) => (prev.length > 1 ? prev.filter((q) => q.id !== id) : prev));

  const validate = (): string | null => {
    if (!title.trim()) return 'Please enter a test title.';
    if (!subject.trim()) return 'Please enter a subject.';
    if (durationMins <= 0) return 'Duration must be greater than 0.';
    if (questions.length === 0) return 'Add at least one question.';
    for (let i = 0; i < questions.length; i += 1) {
      const q = questions[i];
      if (!q.text.trim()) return `Question ${i + 1} is missing its text.`;
      if (q.options.some((o) => !o.trim())) return `Question ${i + 1} has an empty option.`;
      if (q.correctIndex < 0 || q.correctIndex > 3) return `Question ${i + 1} is missing a correct choice.`;
    }
    return null;
  };

  const handleSave = () => {
    const error = validate();
    if (error) {
      toast.error(error);
      return;
    }

    const cleanedQuestions: MockQuestion[] = questions.map((q) => ({
      id: q.id,
      text: q.text.trim(),
      options: q.options.map((o) => o.trim()),
      correctIndex: q.correctIndex,
    }));

    const payload: Omit<MockTest, 'id' | 'createdAt'> = {
      title: title.trim(),
      subject: subject.trim(),
      classes,
      durationMins,
      questions: cleanedQuestions,
      published: editingId ? tests.find((t) => t.id === editingId)?.published ?? false : false,
    };

    if (editingId) {
      updateTest(editingId, payload);
      toast.success('Mock test updated.');
    } else {
      addTest(payload);
      toast.success('Mock test created.');
    }
    closeDialog();
  };

  const handleTogglePublish = (test: MockTest) => {
    setPublished(test.id, !test.published);
    toast.success(test.published ? 'Test unpublished.' : 'Test published.');
  };

  const handleDelete = (test: MockTest) => {
    removeTest(test.id);
    toast.success('Mock test deleted.');
  };

  const openResults = (test: MockTest) => {
    setResultsTest(test);
    setResultsDialogOpen(true);
  };

  // Subject-wise average accuracy across all results
  const subjectAccuracy = useMemo(() => {
    const map = new Map<string, { sum: number; count: number }>();
    results.forEach((r) => {
      const cur = map.get(r.subject) ?? { sum: 0, count: 0 };
      cur.sum += r.accuracy;
      cur.count += 1;
      map.set(r.subject, cur);
    });
    return Array.from(map.entries()).map(([subjectName, { sum, count }]) => ({
      subject: subjectName,
      accuracy: count ? Math.round(sum / count) : 0,
    }));
  }, [results]);

  const leaderboard = useMemo(() => {
    if (!resultsTest) return [];
    return resultsForTest(resultsTest.id)
      .slice()
      .sort((a, b) => b.score - a.score || b.accuracy - a.accuracy);
  }, [resultsTest, resultsForTest]);

  const leaderboardChart = useMemo(
    () => leaderboard.map((r) => ({ name: r.studentName, score: r.score })),
    [leaderboard]
  );

  return (
    <Box sx={{ p: { xs: 2, sm: 3 } }}>
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', sm: 'row' },
          justifyContent: 'space-between',
          alignItems: { xs: 'stretch', sm: 'center' },
          gap: 2,
          mb: 4,
        }}
      >
        <Box>
          <Typography variant="h4" component="h1" gutterBottom fontWeight="bold" sx={{ color: NAVY }}>
            Mock Tests
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Create, assign, and publish mock tests, then review student performance.
          </Typography>
        </Box>
        <Button variant="contained" startIcon={<Add />} onClick={openCreate} sx={{ bgcolor: PRIMARY }}>
          Create Test
        </Button>
      </Box>

      {/* Subject-wise accuracy */}
      {subjectAccuracy.length > 0 && (
        <Card sx={{ mb: 3 }}>
          <CardContent>
            <Typography variant="h6" fontWeight="bold" gutterBottom sx={{ color: NAVY }}>
              Subject-wise Average Accuracy
            </Typography>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={subjectAccuracy}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="subject" />
                <YAxis domain={[0, 100]} />
                <RechartsTooltip formatter={(value: number) => [`${value}%`, 'Accuracy']} />
                <Bar dataKey="accuracy" fill={PRIMARY} name="Avg Accuracy %" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      )}

      <Card>
        <CardContent>
          {tests.length === 0 ? (
            <Alert severity="info">No mock tests yet. Click "Create Test" to add one.</Alert>
          ) : (
            <TableContainer component={Paper} variant="outlined" sx={{ overflowX: 'auto' }}>
              <Table sx={{ minWidth: 760 }}>
                <TableHead>
                  <TableRow>
                    <TableCell>Title</TableCell>
                    <TableCell>Subject</TableCell>
                    <TableCell>Classes</TableCell>
                    <TableCell align="center">Questions</TableCell>
                    <TableCell align="center">Duration</TableCell>
                    <TableCell align="center">Status</TableCell>
                    <TableCell align="right">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {tests.map((test) => (
                    <TableRow key={test.id} hover>
                      <TableCell>
                        <Typography variant="subtitle2" fontWeight={600}>
                          {test.title}
                        </Typography>
                      </TableCell>
                      <TableCell>{test.subject}</TableCell>
                      <TableCell>
                        <Stack direction="row" spacing={0.5} flexWrap="wrap" useFlexGap>
                          {test.classes.length === 0 ? (
                            <Typography variant="caption" color="text.secondary">
                              Unassigned
                            </Typography>
                          ) : (
                            test.classes.map((c) => <Chip key={c} label={c} size="small" />)
                          )}
                        </Stack>
                      </TableCell>
                      <TableCell align="center">{test.questions.length}</TableCell>
                      <TableCell align="center">{test.durationMins} min</TableCell>
                      <TableCell align="center">
                        <Chip
                          label={test.published ? 'Published' : 'Draft'}
                          size="small"
                          color={test.published ? 'success' : 'default'}
                          variant={test.published ? 'filled' : 'outlined'}
                        />
                      </TableCell>
                      <TableCell align="right">
                        <Tooltip title="View Results">
                          <IconButton size="small" onClick={() => openResults(test)}>
                            <Visibility />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title={test.published ? 'Unpublish' : 'Publish'}>
                          <IconButton
                            size="small"
                            color={test.published ? 'warning' : 'success'}
                            onClick={() => handleTogglePublish(test)}
                          >
                            {test.published ? <UnpublishedOutlined /> : <PublishOutlined />}
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Edit">
                          <IconButton size="small" onClick={() => openEdit(test)}>
                            <Edit />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Delete">
                          <IconButton size="small" color="error" onClick={() => handleDelete(test)}>
                            <Delete />
                          </IconButton>
                        </Tooltip>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </CardContent>
      </Card>

      {/* Create / Edit dialog */}
      <Dialog open={dialogOpen} onClose={closeDialog} maxWidth="md" fullWidth>
        <DialogTitle sx={{ color: NAVY, fontWeight: 700 }}>
          {editingId ? 'Edit Mock Test' : 'Create Mock Test'}
        </DialogTitle>
        <DialogContent dividers>
          <Stack spacing={2}>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
              <TextField
                label="Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                sx={{ flex: '1 1 240px', minWidth: 0 }}
              />
              <TextField
                label="Subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                required
                sx={{ flex: '1 1 200px', minWidth: 0 }}
              />
              <TextField
                label="Duration (mins)"
                type="number"
                value={durationMins}
                onChange={(e) => setDurationMins(Number(e.target.value))}
                inputProps={{ min: 1 }}
                sx={{ flex: '1 1 140px', minWidth: 0 }}
              />
            </Box>

            <FormControl fullWidth>
              <InputLabel id="assign-classes-label">Assign Classes</InputLabel>
              <Select
                labelId="assign-classes-label"
                multiple
                value={classes}
                onChange={handleClassesChange}
                input={<OutlinedInput label="Assign Classes" />}
                renderValue={(selected) => (
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                    {selected.map((value) => (
                      <Chip key={value} label={value} size="small" />
                    ))}
                  </Box>
                )}
              >
                {CLASS_OPTIONS.map((cls) => (
                  <MenuItem key={cls} value={cls}>
                    <Checkbox checked={classes.indexOf(cls) > -1} />
                    <ListItemText primary={cls} />
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <Divider textAlign="left">
              <Typography variant="subtitle2" sx={{ color: NAVY }}>
                Questions ({questions.length})
              </Typography>
            </Divider>

            {questions.map((q, qIndex) => (
              <Card key={q.id} variant="outlined" sx={{ borderColor: 'divider' }}>
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.5 }}>
                    <Typography variant="subtitle2" fontWeight={700} sx={{ color: PRIMARY }}>
                      Question {qIndex + 1}
                    </Typography>
                    <IconButton
                      size="small"
                      color="error"
                      onClick={() => removeQuestion(q.id)}
                      disabled={questions.length === 1}
                    >
                      <DeleteOutline />
                    </IconButton>
                  </Box>
                  <TextField
                    label="Question text"
                    value={q.text}
                    onChange={(e) => updateQuestion(q.id, { text: e.target.value })}
                    fullWidth
                    multiline
                    minRows={1}
                    sx={{ mb: 2 }}
                  />
                  <Typography variant="caption" color="text.secondary">
                    Options (select the correct one)
                  </Typography>
                  <RadioGroup
                    value={String(q.correctIndex)}
                    onChange={(e) => updateQuestion(q.id, { correctIndex: Number(e.target.value) })}
                  >
                    {q.options.map((opt, optIndex) => (
                      <Box key={optIndex} sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <FormControlLabel
                          value={String(optIndex)}
                          control={<Radio />}
                          label=""
                          sx={{ m: 0 }}
                        />
                        <TextField
                          label={`Option ${optIndex + 1}`}
                          value={opt}
                          onChange={(e) => updateOption(q.id, optIndex, e.target.value)}
                          size="small"
                          fullWidth
                        />
                      </Box>
                    ))}
                  </RadioGroup>
                </CardContent>
              </Card>
            ))}

            <Button startIcon={<Add />} onClick={addQuestion} variant="outlined" sx={{ alignSelf: 'flex-start' }}>
              Add Question
            </Button>
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={closeDialog}>Cancel</Button>
          <Button variant="contained" onClick={handleSave} sx={{ bgcolor: PRIMARY }}>
            {editingId ? 'Save Changes' : 'Create Test'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Results dialog */}
      <Dialog open={resultsDialogOpen} onClose={() => setResultsDialogOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle sx={{ color: NAVY, fontWeight: 700 }}>
          Results — {resultsTest?.title}
        </DialogTitle>
        <DialogContent dividers>
          {leaderboard.length === 0 ? (
            <Alert severity="info">No attempts submitted for this test yet.</Alert>
          ) : (
            <Stack spacing={3}>
              <Box>
                <Typography variant="subtitle2" fontWeight={700} sx={{ color: NAVY, mb: 1 }}>
                  Score Distribution
                </Typography>
                <ResponsiveContainer width="100%" height={240}>
                  <BarChart data={leaderboardChart}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis allowDecimals={false} />
                    <RechartsTooltip />
                    <Bar dataKey="score" fill={GOLD} name="Score" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </Box>

              <Box>
                <Typography variant="subtitle2" fontWeight={700} sx={{ color: NAVY, mb: 1 }}>
                  Leaderboard
                </Typography>
                <TableContainer component={Paper} variant="outlined">
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell>Rank</TableCell>
                        <TableCell>Student</TableCell>
                        <TableCell align="center">Score</TableCell>
                        <TableCell align="center">Accuracy</TableCell>
                        <TableCell>Submitted</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {leaderboard.map((r, index) => (
                        <TableRow key={r.id} hover>
                          <TableCell>
                            <Stack direction="row" spacing={0.5} alignItems="center">
                              {index === 0 && <EmojiEvents sx={{ fontSize: 18, color: GOLD }} />}
                              <Typography variant="body2" fontWeight={index === 0 ? 700 : 400}>
                                {index + 1}
                              </Typography>
                            </Stack>
                          </TableCell>
                          <TableCell>{r.studentName}</TableCell>
                          <TableCell align="center">
                            {r.score} / {r.total}
                          </TableCell>
                          <TableCell align="center">
                            <Chip
                              label={`${r.accuracy}%`}
                              size="small"
                              color={r.accuracy >= 60 ? 'success' : 'error'}
                              variant="outlined"
                            />
                          </TableCell>
                          <TableCell>
                            <Typography variant="caption" color="text.secondary">
                              {new Date(r.submittedAt).toLocaleString()}
                            </Typography>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Box>
            </Stack>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setResultsDialogOpen(false)}>Close</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default MockTestManagement;
