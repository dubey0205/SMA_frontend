import { useEffect, useMemo, useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Chip,
  Stack,
  Divider,
  Alert,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  LinearProgress,
} from '@mui/material';
import {
  PlayArrow,
  Timer,
  Quiz,
  CheckCircle,
  Cancel,
  HelpOutline,
  Assignment,
} from '@mui/icons-material';
import { toast } from 'react-hot-toast';
import { useMockTests } from '../../contexts/MockTestContext';
import type { MockTest, MockResult } from '../../contexts/MockTestContext';
import { useAuth } from '../../contexts/AuthContext';
import { BRAND } from '../../config/brandColors';

const PRIMARY = BRAND.blue;
const NAVY = BRAND.navy;
const GREEN = BRAND.green;
const RED = BRAND.red;

const formatTime = (seconds: number) => {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
};

const StudentMockTests = () => {
  const { tests, results, submitAttempt } = useMockTests();
  const { user } = useAuth();
  const studentName = user ? `${user.firstName} ${user.lastName}` : 'Student';

  const [activeTest, setActiveTest] = useState<MockTest | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [result, setResult] = useState<MockResult | null>(null);

  const availableTests = useMemo(() => tests.filter((t) => t.published), [tests]);
  const myResults = useMemo(
    () => results.filter((r) => r.studentName === studentName),
    [results, studentName]
  );

  const startTest = (test: MockTest) => {
    setActiveTest(test);
    setAnswers(new Array(test.questions.length).fill(-1));
    setSecondsLeft(test.durationMins * 60);
    setResult(null);
  };

  const handleSubmit = (auto = false) => {
    if (!activeTest) return;
    const created = submitAttempt(activeTest.id, answers, studentName);
    if (created) {
      setResult(created);
      toast[auto ? 'error' : 'success'](
        auto ? 'Time up! Your test was auto-submitted.' : 'Test submitted successfully.'
      );
    } else {
      toast.error('Something went wrong submitting your test.');
      setActiveTest(null);
    }
  };

  // Countdown timer — runs while a test is active and not yet submitted.
  useEffect(() => {
    if (!activeTest || result) return;
    if (secondsLeft <= 0) {
      handleSubmit(true);
      return;
    }
    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);
    return () => window.clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTest, result, secondsLeft]);

  const closeRunner = () => {
    setActiveTest(null);
    setResult(null);
    setAnswers([]);
    setSecondsLeft(0);
  };

  const answeredCount = answers.filter((a) => a >= 0).length;

  return (
    <Box sx={{ p: { xs: 2, sm: 3 } }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom fontWeight="bold" sx={{ color: NAVY }}>
          Mock Tests
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Practice with published mock tests and track your results, {studentName}.
        </Typography>
      </Box>

      {/* Available tests */}
      <Typography variant="h6" fontWeight="bold" sx={{ color: NAVY, mb: 2 }}>
        Available Tests
      </Typography>
      {availableTests.length === 0 ? (
        <Alert severity="info" sx={{ mb: 4 }}>
          No tests are available right now. Please check back later.
        </Alert>
      ) : (
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2.5, mb: 4 }}>
          {availableTests.map((test) => (
            <Box key={test.id} sx={{ flex: '1 1 300px', minWidth: 0 }}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                <CardContent sx={{ flexGrow: 1 }}>
                  <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
                    <Quiz sx={{ color: PRIMARY }} />
                    <Typography variant="h6" fontWeight={700} sx={{ color: NAVY }}>
                      {test.title}
                    </Typography>
                  </Stack>
                  <Chip label={test.subject} size="small" sx={{ mb: 2 }} />
                  <Stack direction="row" spacing={2}>
                    <Stack direction="row" spacing={0.5} alignItems="center">
                      <Assignment sx={{ fontSize: 18, color: 'text.secondary' }} />
                      <Typography variant="body2" color="text.secondary">
                        {test.questions.length} questions
                      </Typography>
                    </Stack>
                    <Stack direction="row" spacing={0.5} alignItems="center">
                      <Timer sx={{ fontSize: 18, color: 'text.secondary' }} />
                      <Typography variant="body2" color="text.secondary">
                        {test.durationMins} min
                      </Typography>
                    </Stack>
                  </Stack>
                </CardContent>
                <Box sx={{ p: 2, pt: 0 }}>
                  <Button
                    fullWidth
                    variant="contained"
                    startIcon={<PlayArrow />}
                    onClick={() => startTest(test)}
                    sx={{ bgcolor: PRIMARY }}
                  >
                    Start Test
                  </Button>
                </Box>
              </Card>
            </Box>
          ))}
        </Box>
      )}

      {/* My results */}
      <Typography variant="h6" fontWeight="bold" sx={{ color: NAVY, mb: 2 }}>
        My Results
      </Typography>
      <Card>
        <CardContent>
          {myResults.length === 0 ? (
            <Alert severity="info">You haven't attempted any mock tests yet.</Alert>
          ) : (
            <TableContainer component={Paper} variant="outlined" sx={{ overflowX: 'auto' }}>
              <Table sx={{ minWidth: 600 }}>
                <TableHead>
                  <TableRow>
                    <TableCell>Test</TableCell>
                    <TableCell>Subject</TableCell>
                    <TableCell align="center">Score</TableCell>
                    <TableCell align="center">Accuracy</TableCell>
                    <TableCell>Date</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {myResults.map((r) => (
                    <TableRow key={r.id} hover>
                      <TableCell>
                        <Typography variant="subtitle2" fontWeight={600}>
                          {r.testTitle}
                        </Typography>
                      </TableCell>
                      <TableCell>{r.subject}</TableCell>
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
          )}
        </CardContent>
      </Card>

      {/* Test runner / results dialog */}
      <Dialog open={Boolean(activeTest)} onClose={result ? closeRunner : undefined} maxWidth="md" fullWidth>
        {activeTest && !result && (
          <>
            <DialogTitle sx={{ color: NAVY, fontWeight: 700 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 2 }}>
                <span>{activeTest.title}</span>
                <Chip
                  icon={<Timer />}
                  label={formatTime(secondsLeft)}
                  color={secondsLeft <= 30 ? 'error' : 'default'}
                  sx={{ fontWeight: 700 }}
                />
              </Box>
            </DialogTitle>
            <DialogContent dividers>
              <Box sx={{ mb: 2 }}>
                <Typography variant="caption" color="text.secondary">
                  Answered {answeredCount} of {activeTest.questions.length}
                </Typography>
                <LinearProgress
                  variant="determinate"
                  value={(answeredCount / activeTest.questions.length) * 100}
                  sx={{ mt: 0.5, borderRadius: 1 }}
                />
              </Box>
              <Stack spacing={2}>
                {activeTest.questions.map((q, qIndex) => (
                  <Card key={q.id} variant="outlined">
                    <CardContent>
                      <Typography variant="subtitle2" fontWeight={700} sx={{ mb: 1.5 }}>
                        {qIndex + 1}. {q.text}
                      </Typography>
                      <FormControl>
                        <RadioGroup
                          value={answers[qIndex] >= 0 ? String(answers[qIndex]) : ''}
                          onChange={(e) =>
                            setAnswers((prev) =>
                              prev.map((a, i) => (i === qIndex ? Number(e.target.value) : a))
                            )
                          }
                        >
                          {q.options.map((opt, optIndex) => (
                            <FormControlLabel
                              key={optIndex}
                              value={String(optIndex)}
                              control={<Radio />}
                              label={opt}
                            />
                          ))}
                        </RadioGroup>
                      </FormControl>
                    </CardContent>
                  </Card>
                ))}
              </Stack>
            </DialogContent>
            <DialogActions>
              <Button onClick={closeRunner} color="inherit">
                Cancel
              </Button>
              <Button variant="contained" onClick={() => handleSubmit(false)} sx={{ bgcolor: PRIMARY }}>
                Submit Test
              </Button>
            </DialogActions>
          </>
        )}

        {activeTest && result && (
          <>
            <DialogTitle sx={{ color: NAVY, fontWeight: 700 }}>Test Results — {activeTest.title}</DialogTitle>
            <DialogContent dividers>
              <Box
                sx={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: 2,
                  mb: 3,
                }}
              >
                <Card variant="outlined" sx={{ flex: '1 1 160px', minWidth: 0 }}>
                  <CardContent sx={{ textAlign: 'center' }}>
                    <Typography variant="h4" fontWeight={800} sx={{ color: PRIMARY }}>
                      {result.score} / {result.total}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Score
                    </Typography>
                  </CardContent>
                </Card>
                <Card variant="outlined" sx={{ flex: '1 1 160px', minWidth: 0 }}>
                  <CardContent sx={{ textAlign: 'center' }}>
                    <Typography
                      variant="h4"
                      fontWeight={800}
                      sx={{ color: result.accuracy >= 60 ? GREEN : RED }}
                    >
                      {result.accuracy}%
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Accuracy
                    </Typography>
                  </CardContent>
                </Card>
              </Box>

              <Divider textAlign="left" sx={{ mb: 2 }}>
                <Typography variant="subtitle2" sx={{ color: NAVY }}>
                  Question Review
                </Typography>
              </Divider>

              <Stack spacing={2}>
                {activeTest.questions.map((q, qIndex) => {
                  const chosen = answers[qIndex];
                  const isCorrect = chosen === q.correctIndex;
                  const notAnswered = chosen < 0;
                  return (
                    <Card key={q.id} variant="outlined">
                      <CardContent>
                        <Stack direction="row" spacing={1} alignItems="flex-start" sx={{ mb: 1 }}>
                          {notAnswered ? (
                            <HelpOutline sx={{ color: 'text.secondary', mt: 0.25 }} />
                          ) : isCorrect ? (
                            <CheckCircle sx={{ color: GREEN, mt: 0.25 }} />
                          ) : (
                            <Cancel sx={{ color: RED, mt: 0.25 }} />
                          )}
                          <Typography variant="subtitle2" fontWeight={700}>
                            {qIndex + 1}. {q.text}
                          </Typography>
                        </Stack>
                        <Stack spacing={0.5} sx={{ pl: 4 }}>
                          {q.options.map((opt, optIndex) => {
                            const isAnswerKey = optIndex === q.correctIndex;
                            const isChosen = optIndex === chosen;
                            let color: string | undefined;
                            if (isAnswerKey) color = GREEN;
                            else if (isChosen && !isCorrect) color = RED;
                            return (
                              <Typography
                                key={optIndex}
                                variant="body2"
                                sx={{ color: color ?? 'text.primary', fontWeight: color ? 600 : 400 }}
                              >
                                {opt}
                                {isAnswerKey && ' (correct answer)'}
                                {isChosen && !isAnswerKey && ' (your answer)'}
                              </Typography>
                            );
                          })}
                          {notAnswered && (
                            <Typography variant="caption" color="text.secondary">
                              Not answered
                            </Typography>
                          )}
                        </Stack>
                      </CardContent>
                    </Card>
                  );
                })}
              </Stack>
            </DialogContent>
            <DialogActions>
              <Button variant="contained" onClick={closeRunner} sx={{ bgcolor: PRIMARY }}>
                Done
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </Box>
  );
};

export default StudentMockTests;
