import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Box, Card, CardContent, Container, Typography, Button, Chip, Alert, Stack, Divider,
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, ToggleButton,
  ToggleButtonGroup, Avatar, CircularProgress, Skeleton, Tooltip,
} from '@mui/material';
import { CheckCircleRounded, ChevronRight, Refresh, EventAvailable } from '@mui/icons-material';
import { toast } from 'react-hot-toast';
import { BRAND } from '../../config/brandColors';
import { makeInitials } from '../../utils/format';
import {
  attendanceService, admissionErrorMessage,
  type TodayView, type AttendanceSession, type AttendanceStatus, type AttendanceMark,
} from '../../services';

/**
 * Attendance — the Daily Attendance workflow (Workflow 2), teacher-facing.
 *
 * A thin reflection of the backend: it lists the sections due today, opens the
 * due register (approved leave pre-marked Excused), lets the teacher mark the
 * roster, and submits — which the backend blocks until everyone is marked. No
 * sequencing lives here; the workflow engine owns it.
 */

const MARKABLE: AttendanceStatus[] = ['present', 'absent', 'late'];
const STATUS_COLOR: Record<AttendanceStatus, string> = {
  present: BRAND.green, absent: BRAND.red, late: BRAND.amber, excused: BRAND.slate,
};
const STATE_CHIP: Record<string, { label: string; color: string }> = {
  NOT_STARTED: { label: 'Not started', color: BRAND.grey },
  OPEN: { label: 'In progress', color: BRAND.amber },
  SUBMITTED: { label: 'Submitted', color: BRAND.green },
};

const AttendanceWorkspace: React.FC = () => {
  const [today, setToday] = useState<TodayView | null>(null);
  const [session, setSession] = useState<AttendanceSession | null>(null);
  const [marks, setMarks] = useState<Record<string, AttendanceStatus>>({});
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadToday = useCallback(async () => {
    setLoading(true);
    try {
      const res = await attendanceService.today();
      setToday(res.data);
      setError(null);
    } catch (err) {
      setError(admissionErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void loadToday(); }, [loadToday]);

  /** Seed local marks from a session's roster (Excused rows are fixed). */
  const hydrateMarks = (s: AttendanceSession) => {
    const next: Record<string, AttendanceStatus> = {};
    s.marks.forEach((m) => { if (m.status) next[m.studentId] = m.status; });
    setMarks(next);
  };

  const openSection = async (sectionId: string) => {
    setBusy(true); setError(null);
    try {
      const res = await attendanceService.openSession(sectionId);
      setSession(res.data);
      hydrateMarks(res.data);
    } catch (err) {
      setError(admissionErrorMessage(err));
      toast.error(admissionErrorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  const backToList = () => { setSession(null); setMarks({}); setError(null); void loadToday(); };

  const isExcused = (m: AttendanceMark) => m.status === 'excused' && Boolean(m.leaveId);
  const setStatus = (studentId: string, status: AttendanceStatus) =>
    setMarks((prev) => ({ ...prev, [studentId]: status }));
  const markAllPresent = () => {
    if (!session) return;
    setMarks((prev) => {
      const next = { ...prev };
      session.marks.forEach((m) => { if (!isExcused(m)) next[m.studentId] = 'present'; });
      return next;
    });
  };

  const submittable = useMemo(() => {
    if (!session) return false;
    return session.marks.every((m) => (m.status === 'excused' && m.leaveId) || Boolean(marks[m.studentId]));
  }, [session, marks]);

  const submit = async () => {
    if (!session) return;
    setBusy(true); setError(null);
    try {
      const payload = session.marks
        .filter((m) => !isExcused(m))
        .map((m) => ({ studentId: m.studentId, status: marks[m.studentId] }));
      await attendanceService.mark(session.sessionId, payload);
      const res = await attendanceService.submit(session.sessionId);
      setSession(res.data);
      const t = res.data.result?.tally || {};
      toast.success(`Attendance submitted — ${t.present || 0} present, ${t.absent || 0} absent`);
    } catch (err) {
      setError(admissionErrorMessage(err));
      toast.error(admissionErrorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  // ── Render: today's list ───────────────────────────────────────────────────
  const renderList = () => {
    if (loading) {
      return <Stack spacing={2}>{[0, 1].map((i) => <Skeleton key={i} variant="rounded" height={84} />)}</Stack>;
    }
    if (!today || today.sessions.length === 0) {
      return (
        <Card>
          <CardContent sx={{ textAlign: 'center', py: 6 }}>
            <EventAvailable sx={{ fontSize: 40, color: 'text.disabled', mb: 1 }} />
            <Typography variant="subtitle1">No classes assigned to you today</Typography>
            <Typography variant="body2" color="text.secondary">Attendance registers appear here on working days.</Typography>
          </CardContent>
        </Card>
      );
    }
    const outstanding = today.sessions.filter((s) => s.state !== 'SUBMITTED').length;
    return (
      <>
        {outstanding > 0 ? (
          <Alert severity="warning" sx={{ mb: 2 }}>
            {outstanding} {outstanding === 1 ? 'register is' : 'registers are'} still to be taken today.
          </Alert>
        ) : (
          <Alert severity="success" sx={{ mb: 2 }} icon={<CheckCircleRounded />}>
            Every register has been submitted today. Nothing outstanding.
          </Alert>
        )}
        <Stack spacing={1.5}>
          {today.sessions.map((s) => {
            const chip = STATE_CHIP[s.state];
            const done = s.state === 'SUBMITTED';
            return (
              <Card key={s.sectionId}>
                <CardContent sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, flexWrap: 'wrap' }}>
                  <Box>
                    <Typography variant="subtitle1" fontWeight={700} sx={{ color: BRAND.navy }}>
                      Class {s.grade} – Section {s.section}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">Morning roll-call · {s.date}</Typography>
                  </Box>
                  <Stack direction="row" spacing={1.5} alignItems="center">
                    <Chip size="small" label={chip.label} sx={{ bgcolor: chip.color, color: '#fff', fontWeight: 600 }} />
                    <Button
                      variant={done ? 'outlined' : 'contained'}
                      endIcon={<ChevronRight />}
                      disabled={busy}
                      onClick={() => openSection(s.sectionId)}
                    >
                      {done ? 'View' : s.state === 'OPEN' ? 'Resume' : 'Take attendance'}
                    </Button>
                  </Stack>
                </CardContent>
              </Card>
            );
          })}
        </Stack>
      </>
    );
  };

  // ── Render: one register ───────────────────────────────────────────────────
  const renderSession = () => {
    if (!session) return null;
    const submitted = session.state === 'SUBMITTED';
    const tally = session.marks.reduce((acc, m) => {
      const st = submitted ? m.status : marks[m.studentId] || (isExcused(m) ? 'excused' : null);
      if (st) acc[st] = (acc[st] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return (
      <>
        <Button startIcon={<ChevronRight sx={{ transform: 'rotate(180deg)' }} />} onClick={backToList} sx={{ mb: 2 }}>
          Back to today’s classes
        </Button>

        <Card sx={{ mb: 2 }}>
          <CardContent>
            <Stack direction="row" justifyContent="space-between" alignItems="center" flexWrap="wrap" gap={1}>
              <Box>
                <Typography variant="h6" fontWeight={700} sx={{ color: BRAND.navy }}>
                  Class {session.grade} – Section {session.section}
                </Typography>
                <Typography variant="body2" color="text.secondary">{session.sessionLabel} · {session.date}</Typography>
              </Box>
              <Chip
                label={STATE_CHIP[session.state].label}
                sx={{ bgcolor: STATE_CHIP[session.state].color, color: '#fff', fontWeight: 600 }}
              />
            </Stack>

            <Stack direction="row" spacing={1} sx={{ mt: 2 }} flexWrap="wrap" useFlexGap>
              {(['present', 'absent', 'late', 'excused'] as AttendanceStatus[]).map((st) => (
                <Chip key={st} size="small" variant="outlined"
                  label={`${st[0].toUpperCase()}${st.slice(1)}: ${tally[st] || 0}`}
                  sx={{ borderColor: STATUS_COLOR[st], color: STATUS_COLOR[st] }} />
              ))}
            </Stack>
          </CardContent>
        </Card>

        {submitted && (
          <Alert severity="success" sx={{ mb: 2 }} icon={<CheckCircleRounded />}>
            Submitted{session.submittedAt ? '' : ''}. Guardians of absent students have been notified.
            {session.result?.newlyAtRisk && session.result.newlyAtRisk.length > 0 && (
              <> {session.result.newlyAtRisk.map((r) => `${r.studentName} is now at risk (${r.percent}%)`).join('; ')}.</>
            )}
          </Alert>
        )}
        {error && <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError(null)}>{error}</Alert>}

        <Card>
          <CardContent>
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
              <Typography variant="subtitle1" fontWeight={700}>Roster ({session.marks.length})</Typography>
              {!submitted && <Button size="small" onClick={markAllPresent} disabled={busy}>Mark all present</Button>}
            </Stack>
            <Divider sx={{ mb: 1 }} />
            <TableContainer sx={{ overflowX: 'auto' }}>
              <Table size="small">
                <TableHead>
                  <TableRow>
                    <TableCell>Roll</TableCell>
                    <TableCell>Student</TableCell>
                    <TableCell align="right">Status</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {session.marks.map((m) => {
                    const excused = isExcused(m);
                    const value = submitted ? m.status : excused ? 'excused' : marks[m.studentId] || null;
                    return (
                      <TableRow key={m.studentId} hover>
                        <TableCell>{m.rollNo}</TableCell>
                        <TableCell>
                          <Stack direction="row" spacing={1.5} alignItems="center">
                            <Avatar sx={{ width: 30, height: 30, fontSize: 13, bgcolor: `${BRAND.blue}22`, color: BRAND.blue }}>
                              {makeInitials(m.studentName.split(' ')[0], m.studentName.split(' ')[1])}
                            </Avatar>
                            <Typography variant="body2" fontWeight={600}>{m.studentName}</Typography>
                            {excused && <Chip size="small" label="On approved leave" sx={{ bgcolor: `${BRAND.slate}18`, color: BRAND.slate }} />}
                          </Stack>
                        </TableCell>
                        <TableCell align="right">
                          {submitted || excused ? (
                            <Chip size="small" label={value ? `${value[0].toUpperCase()}${value.slice(1)}` : '—'}
                              sx={{ bgcolor: value ? STATUS_COLOR[value as AttendanceStatus] : BRAND.grey, color: '#fff', fontWeight: 600 }} />
                          ) : (
                            <ToggleButtonGroup
                              size="small" exclusive value={value}
                              onChange={(_e, v) => v && setStatus(m.studentId, v)}
                            >
                              {MARKABLE.map((st) => (
                                <ToggleButton key={st} value={st} sx={{
                                  px: 1.25, textTransform: 'none',
                                  '&.Mui-selected': { bgcolor: STATUS_COLOR[st], color: '#fff', '&:hover': { bgcolor: STATUS_COLOR[st] } },
                                }}>
                                  {st[0].toUpperCase()}{st.slice(1)}
                                </ToggleButton>
                              ))}
                            </ToggleButtonGroup>
                          )}
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </TableContainer>

            {!submitted && (
              <Box sx={{ mt: 2, display: 'flex', justifyContent: 'flex-end' }}>
                <Tooltip title={submittable ? '' : 'Mark every student to submit'}>
                  <span>
                    <Button variant="contained" disabled={!submittable || busy} onClick={submit}
                      startIcon={busy ? <CircularProgress size={18} color="inherit" /> : <CheckCircleRounded />}>
                      Submit attendance
                    </Button>
                  </span>
                </Tooltip>
              </Box>
            )}
          </CardContent>
        </Card>
      </>
    );
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" component="h1" fontWeight={700} sx={{ color: BRAND.navy }}>Attendance</Typography>
        <Typography variant="body2" color="text.secondary">
          Take the daily register for your classes — the platform counts, watches thresholds, and notifies guardians.
        </Typography>
      </Box>

      {!session && error && <Alert severity="warning" sx={{ mb: 2 }} action={<Button size="small" startIcon={<Refresh />} onClick={loadToday}>Retry</Button>}>{error}</Alert>}

      {session ? renderSession() : renderList()}
    </Container>
  );
};

export default AttendanceWorkspace;
