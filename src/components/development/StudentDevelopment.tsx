import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Box, Card, CardContent, Container, Typography, Button, Chip, Alert, Stack, Divider,
  Skeleton, Dialog, DialogTitle, DialogContent, DialogActions, TextField, MenuItem, Drawer, IconButton,
} from '@mui/material';
import {
  Refresh, FavoriteBorder, EmojiEventsOutlined, ForumOutlined, ReportProblemOutlined,
  CheckCircleRounded, ThumbUpAltOutlined, TimelineOutlined, Close, VisibilityOutlined, SchoolOutlined,
} from '@mui/icons-material';
import { toast } from 'react-hot-toast';
import { BRAND } from '../../config/brandColors';
import { formatDate } from '../../utils/format';
import { useAuth } from '../../contexts/AuthContext';
import { UserRole } from '../../types';
import {
  developmentService, admissionErrorMessage, INTERVENTION_LABEL,
  type DevelopmentCase, type NeedsSupport, type StudentProfile, type CaseState,
  type InterventionType, type ReviewOutcome, type SupportDimension,
} from '../../services';

/**
 * Student Development — the growth & support workspace (Workflow 4).
 *
 * Not a marks module: it surfaces who could use support (from real signals like
 * the Attendance At-Risk hand-off), lets a teacher choose a recommended
 * intervention (the Principal approves), and — the positive half — recognises
 * students who are improving. Every screen reinforces "we develop, not measure."
 */

const STATE_ORDER: CaseState[] = ['PLAN_PROPOSED', 'IDENTIFIED', 'REVIEW', 'ACTIVE', 'IMPROVED', 'CLOSED'];
const STATE_META: Record<CaseState, { heading: string; blurb: string; color: string; icon: React.ReactNode }> = {
  PLAN_PROPOSED: { heading: 'Awaiting a decision', blurb: 'A plan is ready for the Principal to approve.', color: BRAND.red, icon: <ThumbUpAltOutlined /> },
  IDENTIFIED: { heading: 'Support identified', blurb: 'Choose a recommended way to help.', color: BRAND.amber, icon: <FavoriteBorder /> },
  REVIEW: { heading: 'In review', blurb: 'Has the student improved?', color: BRAND.blue, icon: <VisibilityOutlined /> },
  ACTIVE: { heading: 'Plan underway', blurb: 'Support is in progress.', color: BRAND.slate, icon: <ForumOutlined /> },
  IMPROVED: { heading: 'Improving — recognise', blurb: 'Celebrate the growth.', color: BRAND.green, icon: <EmojiEventsOutlined /> },
  CLOSED: { heading: 'Closed', blurb: 'Resolved.', color: BRAND.grey, icon: <CheckCircleRounded /> },
};

type DialogKind = 'open' | 'propose' | 'review' | 'recognise' | 'reject' | 'note' | 'close' | 'escalate' | null;

const StudentDevelopment: React.FC = () => {
  const { user } = useAuth();
  const canManage = user?.role === UserRole.ADMIN || user?.role === UserRole.TEACHER;
  const canApprove = user?.role === UserRole.ADMIN || user?.role === UserRole.PRINCIPAL;

  const [needsSupport, setNeedsSupport] = useState<NeedsSupport[]>([]);
  const [cases, setCases] = useState<DevelopmentCase[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [dialog, setDialog] = useState<DialogKind>(null);
  const [activeCase, setActiveCase] = useState<DevelopmentCase | null>(null);
  const [flagItem, setFlagItem] = useState<NeedsSupport | null>(null);
  const [form, setForm] = useState({ concern: '', dimension: 'attendance' as SupportDimension, type: 'parent_discussion' as InterventionType, reviewInDays: '14', steps: '', outcome: 'improved' as ReviewOutcome, note: '', reason: '' });

  const [drawer, setDrawer] = useState(false);
  const [profile, setProfile] = useState<StudentProfile | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await developmentService.worklist();
      setNeedsSupport(res.data.needsSupport);
      setCases(res.data.cases);
      setError(null);
    } catch (err) { setError(admissionErrorMessage(err)); } finally { setLoading(false); }
  }, []);

  useEffect(() => { void load(); }, [load]);

  const run = async (fn: () => Promise<unknown>, message: string) => {
    setBusy(true);
    try { await fn(); toast.success(message); setDialog(null); setActiveCase(null); setFlagItem(null); await load(); }
    catch (err) { toast.error(admissionErrorMessage(err)); } finally { setBusy(false); }
  };

  const openProfile = async (studentId: string) => {
    setDrawer(true); setProfile(null);
    try { const res = await developmentService.studentProfile(studentId); setProfile(res.data); }
    catch (err) { toast.error(admissionErrorMessage(err)); }
  };

  const grouped = useMemo(() => {
    const m = new Map<CaseState, DevelopmentCase[]>();
    cases.forEach((c) => { const l = m.get(c.state) || []; l.push(c); m.set(c.state, l); });
    return m;
  }, [cases]);

  const can = (c: DevelopmentCase, cmd: string) => c.allowedCommands.includes(cmd);

  const caseActions = (c: DevelopmentCase) => {
    const b: React.ReactNode[] = [];
    b.push(<Button key="v" size="small" startIcon={<TimelineOutlined />} onClick={() => openProfile(c.studentId)}>Growth</Button>);
    if (canManage && can(c, 'PROPOSE_PLAN')) b.push(<Button key="p" size="small" variant="contained" onClick={() => { setActiveCase(c); setForm((f) => ({ ...f, type: c.recommendations[0] || 'parent_discussion', reviewInDays: '14', steps: '' })); setDialog('propose'); }}>Propose a plan</Button>);
    if (canApprove && can(c, 'APPROVE_PLAN')) b.push(<Button key="a" size="small" variant="contained" startIcon={<ThumbUpAltOutlined />} disabled={busy} onClick={() => run(() => developmentService.approve(c.caseId), 'Plan approved')}>Approve</Button>);
    if (canApprove && can(c, 'REJECT_PLAN')) b.push(<Button key="r" size="small" color="inherit" onClick={() => { setActiveCase(c); setForm((f) => ({ ...f, reason: '' })); setDialog('reject'); }}>Send back</Button>);
    if (canManage && can(c, 'RECORD_REVIEW')) b.push(<Button key="rv" size="small" startIcon={<VisibilityOutlined />} onClick={() => { setActiveCase(c); setForm((f) => ({ ...f, outcome: 'improved', note: '' })); setDialog('review'); }}>Record review</Button>);
    if (canManage && can(c, 'RECOGNISE_IMPROVEMENT')) b.push(<Button key="rec" size="small" variant="contained" sx={{ bgcolor: BRAND.green }} startIcon={<EmojiEventsOutlined />} onClick={() => { setActiveCase(c); setForm((f) => ({ ...f, note: '' })); setDialog('recognise'); }}>Recognise</Button>);
    if (canManage && can(c, 'ADD_NOTE')) b.push(<Button key="n" size="small" onClick={() => { setActiveCase(c); setForm((f) => ({ ...f, note: '' })); setDialog('note'); }}>Add note</Button>);
    if (canManage && can(c, 'ESCALATE')) b.push(<Button key="e" size="small" startIcon={<ReportProblemOutlined />} onClick={() => { setActiveCase(c); setForm((f) => ({ ...f, note: '' })); setDialog('escalate'); }}>Escalate</Button>);
    if (canManage && can(c, 'CLOSE_CASE')) b.push(<Button key="c" size="small" color="inherit" onClick={() => { setActiveCase(c); setForm((f) => ({ ...f, reason: 'resolved' })); setDialog('close'); }}>Close</Button>);
    return b;
  };

  const caseCard = (c: DevelopmentCase) => (
    <Card key={c.caseId} variant="outlined">
      <CardContent sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, alignItems: 'center', justifyContent: 'space-between' }}>
        <Box sx={{ minWidth: 220 }}>
          <Typography variant="subtitle1" fontWeight={700} sx={{ color: BRAND.navy }}>{c.studentName} · Class {c.grade}-{c.section}</Typography>
          <Typography variant="body2" color="text.secondary">{c.dimension} · {c.concern}</Typography>
          {c.plan && <Typography variant="caption" sx={{ color: BRAND.blue, display: 'block', mt: 0.5 }}>{INTERVENTION_LABEL[c.plan.type]} · review by {c.plan.reviewDate}</Typography>}
          {c.recognition && <Typography variant="caption" sx={{ color: BRAND.green, display: 'block', mt: 0.5 }}>🎉 {c.recognition.note}</Typography>}
        </Box>
        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>{caseActions(c)}</Stack>
      </CardContent>
    </Card>
  );

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 2, mb: 3 }}>
        <Box>
          <Typography variant="h4" component="h1" fontWeight={700} sx={{ color: BRAND.navy }}>Student Development</Typography>
          <Typography variant="body2" color="text.secondary">
            Who could use support, and who is growing. The platform surfaces the signals and recommends; you decide and act. We develop students — we don’t measure them.
          </Typography>
        </Box>
        <Button size="small" startIcon={<Refresh />} onClick={load} disabled={loading}>Refresh</Button>
      </Box>

      {error && <Alert severity="warning" sx={{ mb: 2 }} action={<Button size="small" onClick={load}>Retry</Button>}>{error}</Alert>}

      {loading ? (
        <Stack spacing={2}>{[0, 1, 2].map((i) => <Skeleton key={i} variant="rounded" height={90} />)}</Stack>
      ) : (
        <Stack spacing={4}>
          {/* The Attendance hand-off: students who could use support */}
          {needsSupport.length > 0 && (
            <Box>
              <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 1.5 }}>
                <Box sx={{ width: 34, height: 34, borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: `${BRAND.amber}18`, color: BRAND.amber }}><FavoriteBorder /></Box>
                <Box>
                  <Typography variant="subtitle1" fontWeight={700}>Students who could use support <Chip size="small" label={needsSupport.length} sx={{ ml: 0.5 }} /></Typography>
                  <Typography variant="caption" color="text.secondary">Surfaced from attendance — a prompt for you to judge, not a verdict.</Typography>
                </Box>
              </Stack>
              <Stack spacing={1.5}>
                {needsSupport.map((n) => (
                  <Card key={n.flagId} variant="outlined">
                    <CardContent sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
                      <Box>
                        <Typography variant="subtitle1" fontWeight={700} sx={{ color: BRAND.navy }}>{n.studentName} · Class {n.grade}-{n.section}</Typography>
                        <Typography variant="body2" color="text.secondary">Attendance {n.percent}% — below the {n.threshold}% threshold</Typography>
                      </Box>
                      <Stack direction="row" spacing={1}>
                        <Button size="small" startIcon={<TimelineOutlined />} onClick={() => openProfile(n.studentId)}>Growth</Button>
                        {canManage && <Button size="small" variant="contained" onClick={() => { setFlagItem(n); setForm((f) => ({ ...f, dimension: 'attendance', concern: `Attendance ${n.percent}%, below the ${n.threshold}% threshold` })); setDialog('open'); }}>Start support</Button>}
                      </Stack>
                    </CardContent>
                  </Card>
                ))}
              </Stack>
            </Box>
          )}

          {STATE_ORDER.filter((s) => (grouped.get(s) || []).length > 0).map((state) => {
            const meta = STATE_META[state];
            return (
              <Box key={state}>
                <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 1.5 }}>
                  <Box sx={{ width: 34, height: 34, borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: `${meta.color}18`, color: meta.color }}>{meta.icon}</Box>
                  <Box>
                    <Typography variant="subtitle1" fontWeight={700}>{meta.heading} <Chip size="small" label={(grouped.get(state) || []).length} sx={{ ml: 0.5 }} /></Typography>
                    <Typography variant="caption" color="text.secondary">{meta.blurb}</Typography>
                  </Box>
                </Stack>
                <Stack spacing={1.5}>{(grouped.get(state) || []).map(caseCard)}</Stack>
              </Box>
            );
          })}
          {needsSupport.length === 0 && cases.length === 0 && (
            <Card><CardContent sx={{ textAlign: 'center', py: 6 }}>
              <SchoolOutlined sx={{ fontSize: 40, color: 'text.disabled', mb: 1 }} />
              <Typography variant="subtitle1">Nothing needs attention right now</Typography>
              <Typography variant="body2" color="text.secondary">Support needs and growth will appear here as signals come in.</Typography>
            </CardContent></Card>
          )}
        </Stack>
      )}

      {/* Dialogs */}
      <Dialog open={dialog === 'open'} onClose={() => setDialog(null)} fullWidth maxWidth="xs">
        <DialogTitle>Start support — {flagItem?.studentName}</DialogTitle>
        <DialogContent>
          <TextField fullWidth size="small" label="What's the concern?" multiline minRows={2} sx={{ mt: 1 }} value={form.concern} onChange={(e) => setForm({ ...form, concern: e.target.value })} />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialog(null)}>Cancel</Button>
          <Button variant="contained" disabled={busy || !form.concern} onClick={() => flagItem && run(() => developmentService.openCase({ studentId: flagItem.studentId, studentName: flagItem.studentName, grade: flagItem.grade, section: flagItem.section, dimension: 'attendance', concern: form.concern, linkedFlagId: flagItem.flagId }), 'Support started')}>Start</Button>
        </DialogActions>
      </Dialog>

      <Dialog open={dialog === 'propose'} onClose={() => setDialog(null)} fullWidth maxWidth="xs">
        <DialogTitle>Propose a plan — {activeCase?.studentName}</DialogTitle>
        <DialogContent>
          <Alert severity="info" sx={{ mb: 2 }}>Recommended for this {activeCase?.dimension} concern: {(activeCase?.recommendations || []).map((t) => INTERVENTION_LABEL[t]).join(', ')}. The Principal approves before it begins.</Alert>
          <TextField select fullWidth size="small" label="Intervention" sx={{ mb: 2 }} value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as InterventionType })}>
            {Object.keys(INTERVENTION_LABEL).map((t) => <MenuItem key={t} value={t}>{INTERVENTION_LABEL[t as InterventionType]}{(activeCase?.recommendations || []).includes(t as InterventionType) ? ' · recommended' : ''}</MenuItem>)}
          </TextField>
          <TextField fullWidth size="small" label="Steps / plan" multiline minRows={2} sx={{ mb: 2 }} value={form.steps} onChange={(e) => setForm({ ...form, steps: e.target.value })} />
          <TextField fullWidth size="small" type="number" label="Review in (days)" value={form.reviewInDays} onChange={(e) => setForm({ ...form, reviewInDays: e.target.value })} />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialog(null)}>Cancel</Button>
          <Button variant="contained" disabled={busy} onClick={() => activeCase && run(() => developmentService.proposePlan(activeCase.caseId, { type: form.type, steps: form.steps, reviewInDays: Number(form.reviewInDays) }), 'Plan proposed for approval')}>Propose</Button>
        </DialogActions>
      </Dialog>

      <Dialog open={dialog === 'review'} onClose={() => setDialog(null)} fullWidth maxWidth="xs">
        <DialogTitle>Record review — {activeCase?.studentName}</DialogTitle>
        <DialogContent>
          <TextField select fullWidth size="small" label="Has the student improved?" sx={{ mb: 2, mt: 1 }} value={form.outcome} onChange={(e) => setForm({ ...form, outcome: e.target.value as ReviewOutcome })}>
            <MenuItem value="improved">Improved</MenuItem>
            <MenuItem value="partial">Some progress</MenuItem>
            <MenuItem value="no_change">No change</MenuItem>
          </TextField>
          <TextField fullWidth size="small" label="Note" multiline minRows={2} value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialog(null)}>Cancel</Button>
          <Button variant="contained" disabled={busy} onClick={() => activeCase && run(() => developmentService.review(activeCase.caseId, form.outcome, form.note), 'Review recorded')}>Record</Button>
        </DialogActions>
      </Dialog>

      {(['recognise', 'note', 'escalate'] as const).map((kind) => (
        <Dialog key={kind} open={dialog === kind} onClose={() => setDialog(null)} fullWidth maxWidth="xs">
          <DialogTitle>{kind === 'recognise' ? 'Recognise growth' : kind === 'escalate' ? 'Escalate to the Principal' : 'Add a note'} — {activeCase?.studentName}</DialogTitle>
          <DialogContent>
            <TextField fullWidth size="small" label={kind === 'recognise' ? 'What has grown?' : 'Note'} multiline minRows={2} sx={{ mt: 1 }} value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} />
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setDialog(null)}>Cancel</Button>
            <Button variant="contained" disabled={busy} onClick={() => activeCase && run(
              () => kind === 'recognise' ? developmentService.recognise(activeCase.caseId, form.note)
                : kind === 'escalate' ? developmentService.escalate(activeCase.caseId, form.note)
                  : developmentService.addNote(activeCase.caseId, form.note),
              kind === 'recognise' ? 'Growth recognised' : kind === 'escalate' ? 'Escalated' : 'Note added')}>Save</Button>
          </DialogActions>
        </Dialog>
      ))}

      {(['reject', 'close'] as const).map((kind) => (
        <Dialog key={kind} open={dialog === kind} onClose={() => setDialog(null)} fullWidth maxWidth="xs">
          <DialogTitle>{kind === 'reject' ? 'Send the plan back' : 'Close support'} — {activeCase?.studentName}</DialogTitle>
          <DialogContent>
            <TextField fullWidth size="small" label="Reason" sx={{ mt: 1 }} value={form.reason} onChange={(e) => setForm({ ...form, reason: e.target.value })} />
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setDialog(null)}>Cancel</Button>
            <Button variant="contained" disabled={busy} onClick={() => activeCase && run(
              () => kind === 'reject' ? developmentService.reject(activeCase.caseId, form.reason) : developmentService.close(activeCase.caseId, form.reason || 'resolved'),
              kind === 'reject' ? 'Plan sent back' : 'Support closed')}>{kind === 'reject' ? 'Send back' : 'Close'}</Button>
          </DialogActions>
        </Dialog>
      ))}

      {/* Growth profile drawer */}
      <Drawer anchor="right" open={drawer} onClose={() => setDrawer(false)} PaperProps={{ sx: { width: { xs: '100%', sm: 420 } } }}>
        <Box sx={{ p: 3 }}>
          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
            <Typography variant="h6" fontWeight={700} sx={{ color: BRAND.navy }}>Growth profile</Typography>
            <IconButton onClick={() => setDrawer(false)}><Close /></IconButton>
          </Stack>
          {!profile ? <Stack spacing={2}>{[0, 1, 2].map((i) => <Skeleton key={i} height={60} />)}</Stack> : (
            <Stack spacing={2.5}>
              <Box>
                <Typography variant="subtitle1" fontWeight={700}>{profile.studentName}</Typography>
                <Typography variant="body2" color="text.secondary">Class {profile.grade}-{profile.section}</Typography>
                {profile.signals.attendanceAtRisk && <Chip size="small" sx={{ mt: 1, bgcolor: `${BRAND.red}18`, color: BRAND.red }} label={`Attendance ${profile.signals.attendanceAtRisk.percent}% (below ${profile.signals.attendanceAtRisk.threshold}%)`} />}
              </Box>
              {profile.strengths.length > 0 && (
                <Box>
                  <Typography variant="subtitle2" sx={{ color: BRAND.green, mb: 0.5 }}>Strengths</Typography>
                  {profile.strengths.map((s, i) => <Typography key={i} variant="body2">• {s.note}</Typography>)}
                </Box>
              )}
              {profile.areasToGrow.length > 0 && (
                <Box>
                  <Typography variant="subtitle2" sx={{ color: BRAND.amber, mb: 0.5 }}>Areas to grow</Typography>
                  {profile.areasToGrow.map((s, i) => <Typography key={i} variant="body2">• {s.note}</Typography>)}
                </Box>
              )}
              <Divider />
              <Box>
                <Typography variant="subtitle2" sx={{ mb: 1 }}>Growth journey</Typography>
                {profile.timeline.length === 0 ? <Typography variant="body2" color="text.secondary">No entries yet.</Typography> : (
                  <Stack spacing={1.5}>
                    {[...profile.timeline].reverse().map((e, i) => (
                      <Box key={i} sx={{ pl: 1.5, borderLeft: `3px solid ${e.kind === 'recognition' ? BRAND.green : e.kind === 'concern' ? BRAND.amber : BRAND.blue}` }}>
                        <Typography variant="body2" fontWeight={600}>{e.event}</Typography>
                        <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>{formatDate(e.at)}</Typography>
                        <Typography variant="body2" color="text.secondary">{e.summary}</Typography>
                      </Box>
                    ))}
                  </Stack>
                )}
              </Box>
            </Stack>
          )}
        </Box>
      </Drawer>
    </Container>
  );
};

export default StudentDevelopment;
