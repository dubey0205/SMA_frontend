import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Box, Card, CardContent, Container, Typography, Button, Chip, Alert, Stack, Divider,
  Skeleton, Dialog, DialogTitle, DialogContent, DialogActions, TextField, MenuItem, Tooltip,
} from '@mui/material';
import {
  Refresh, NotificationsActiveOutlined, ForumOutlined, VolunteerActivismOutlined,
  ReportProblemOutlined, PaymentsOutlined, CheckCircleRounded, ThumbUpAltOutlined, ThumbDownAltOutlined,
} from '@mui/icons-material';
import { toast } from 'react-hot-toast';
import { BRAND } from '../../config/brandColors';
import { formatINR } from '../../utils/format';
import { useAuth } from '../../contexts/AuthContext';
import { UserRole } from '../../types';
import {
  feeService, admissionErrorMessage,
  type FeeRelationship, type RelationshipState, type ConcessionType,
} from '../../services';

/**
 * Fee Relationships — the Accountant & Principal workspace for Workflow 3.
 *
 * Families are grouped by *communication posture*, not lumped into one "overdue"
 * list, and each shows only the friction-reducing actions it's ready for. The
 * locked split is honoured in the UI too: only a Principal sees Approve/Decline.
 */

const POSTURE_ORDER: RelationshipState[] = ['ESCALATED', 'FOLLOW_UP', 'REMINDER', 'AWAITING', 'CONCESSION', 'SETTLED'];
const POSTURE_META: Record<RelationshipState, { heading: string; blurb: string; color: string; icon: React.ReactNode }> = {
  ESCALATED: { heading: 'Awaiting a decision', blurb: 'A concession or a considered call for you.', color: BRAND.red, icon: <ReportProblemOutlined /> },
  FOLLOW_UP: { heading: 'In personal follow-up', blurb: 'A conversation is underway.', color: BRAND.amber, icon: <ForumOutlined /> },
  REMINDER: { heading: 'Reminder sent — watching', blurb: 'A gentle nudge has gone out.', color: BRAND.blue, icon: <NotificationsActiveOutlined /> },
  AWAITING: { heading: 'Awaiting payment', blurb: 'Within grace — nothing pressing.', color: BRAND.slate, icon: <PaymentsOutlined /> },
  CONCESSION: { heading: 'Concession in place', blurb: 'The school has adapted the ask.', color: BRAND.green, icon: <VolunteerActivismOutlined /> },
  SETTLED: { heading: 'Settled — healthy', blurb: 'Resolved, with thanks.', color: BRAND.grey, icon: <CheckCircleRounded /> },
};

type DialogKind = 'concession' | 'payment' | 'approve' | 'escalate' | null;

const FeeRelationships: React.FC = () => {
  const { user } = useAuth();
  const canManage = user?.role === UserRole.ADMIN || user?.role === UserRole.ACCOUNTANT;
  const canApprove = user?.role === UserRole.ADMIN || user?.role === UserRole.PRINCIPAL;

  const [rels, setRels] = useState<FeeRelationship[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [dialog, setDialog] = useState<DialogKind>(null);
  const [active, setActive] = useState<FeeRelationship | null>(null);
  const [form, setForm] = useState<{ type: ConcessionType; value: string; note: string; amount: string; method: string; reason: string }>(
    { type: 'waiver', value: '50', note: '', amount: '', method: 'upi', reason: '' },
  );

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await feeService.worklist();
      setRels(res.data.relationships);
      setError(null);
    } catch (err) {
      setError(admissionErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  const run = async (fn: () => Promise<unknown>, message: string) => {
    setBusy(true);
    try {
      await fn();
      toast.success(message);
      setDialog(null); setActive(null);
      await load();
    } catch (err) {
      toast.error(admissionErrorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  const openDialog = (kind: DialogKind, rel: FeeRelationship) => {
    setActive(rel);
    setForm((f) => ({ ...f, value: '50', note: '', amount: String(rel.outstanding), method: 'upi', reason: '' }));
    setDialog(kind);
  };

  const grouped = useMemo(() => {
    const map = new Map<RelationshipState, FeeRelationship[]>();
    (rels || []).forEach((r) => { const l = map.get(r.state) || []; l.push(r); map.set(r.state, l); });
    return map;
  }, [rels]);

  const outstandingTotal = (rels || []).filter((r) => r.state !== 'SETTLED').reduce((s, r) => s + r.outstanding, 0);

  const can = (rel: FeeRelationship, cmd: string) => rel.allowedCommands.includes(cmd);

  const actionsFor = (rel: FeeRelationship) => {
    const btns: React.ReactNode[] = [];
    if (canManage && can(rel, 'SEND_REMINDER')) btns.push(<Button key="r" size="small" startIcon={<NotificationsActiveOutlined />} disabled={busy} onClick={() => run(() => feeService.sendReminder(rel.relationshipId), 'Gentle reminder sent')}>Send reminder</Button>);
    if (canManage && can(rel, 'START_FOLLOW_UP')) btns.push(<Button key="f" size="small" startIcon={<ForumOutlined />} disabled={busy} onClick={() => run(() => feeService.startFollowUp(rel.relationshipId), 'Follow-up started')}>Start follow-up</Button>);
    if (canManage && can(rel, 'PROPOSE_CONCESSION')) btns.push(<Button key="c" size="small" startIcon={<VolunteerActivismOutlined />} disabled={busy} onClick={() => openDialog('concession', rel)}>Propose concession</Button>);
    if (canManage && can(rel, 'ESCALATE')) btns.push(<Button key="e" size="small" startIcon={<ReportProblemOutlined />} disabled={busy} onClick={() => openDialog('escalate', rel)}>Escalate</Button>);
    if (canManage && can(rel, 'RECORD_PAYMENT')) btns.push(<Button key="p" size="small" startIcon={<PaymentsOutlined />} disabled={busy} onClick={() => openDialog('payment', rel)}>Record payment</Button>);
    if (canApprove && can(rel, 'APPROVE_CONCESSION')) btns.push(<Button key="a" size="small" variant="contained" startIcon={<ThumbUpAltOutlined />} disabled={busy} onClick={() => openDialog('approve', rel)}>Approve</Button>);
    if (canApprove && can(rel, 'DECLINE_CONCESSION')) btns.push(<Button key="d" size="small" color="inherit" startIcon={<ThumbDownAltOutlined />} disabled={busy} onClick={() => run(() => feeService.declineConcession(rel.relationshipId), 'Concession declined')}>Decline</Button>);
    return btns;
  };

  const relCard = (rel: FeeRelationship) => (
    <Card key={rel.relationshipId} variant="outlined">
      <CardContent sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, alignItems: 'center', justifyContent: 'space-between' }}>
        <Box sx={{ minWidth: 220 }}>
          <Typography variant="subtitle1" fontWeight={700} sx={{ color: BRAND.navy }}>{rel.studentName}</Typography>
          <Typography variant="body2" color="text.secondary">
            Guardian: {rel.guardianName} · {rel.term}
          </Typography>
          {rel.proposedConcession && (
            <Typography variant="caption" sx={{ color: BRAND.red, display: 'block', mt: 0.5 }}>
              Proposed: {String(rel.proposedConcession.type).replace(/_/g, ' ')}
              {rel.proposedConcession.type === 'waiver' ? ` ${rel.proposedConcession.value}%` : ''}
              {rel.proposedConcession.note ? ` — ${rel.proposedConcession.note}` : ''}
            </Typography>
          )}
          {rel.concession && (
            <Typography variant="caption" sx={{ color: BRAND.green, display: 'block', mt: 0.5 }}>
              {String(rel.concession.type).replace(/_/g, ' ')} approved{rel.concession.reason ? ` — ${rel.concession.reason}` : ''}
            </Typography>
          )}
        </Box>
        <Box sx={{ textAlign: 'right', minWidth: 130 }}>
          <Typography variant="h6" sx={{ color: rel.outstanding > 0 ? BRAND.navy : BRAND.green }}>
            {rel.outstanding > 0 ? formatINR(rel.outstanding) : 'Settled'}
          </Typography>
          <Typography variant="caption" color="text.secondary">
            {rel.outstanding > 0 ? `of ${formatINR(rel.netAmount)}` : `${formatINR(rel.feeAmount)} ${rel.settleReason?.replace(/_/g, ' ') || ''}`}
          </Typography>
          {rel.overdue && <Chip size="small" label="Overdue" sx={{ ml: 1, bgcolor: `${BRAND.red}18`, color: BRAND.red }} />}
        </Box>
        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ width: { xs: '100%', md: 'auto' } }}>
          {actionsFor(rel)}
        </Stack>
      </CardContent>
    </Card>
  );

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 2, mb: 3 }}>
        <Box>
          <Typography variant="h4" component="h1" fontWeight={700} sx={{ color: BRAND.navy }}>Fee Relationships</Typography>
          <Typography variant="body2" color="text.secondary">
            Keep every family’s fee relationship healthy — the right conversation at the right time, never a blunt collection list.
          </Typography>
        </Box>
        <Stack direction="row" spacing={2} alignItems="center">
          <Box sx={{ textAlign: 'right' }}>
            <Typography variant="h6" sx={{ color: BRAND.navy }}>{formatINR(outstandingTotal)}</Typography>
            <Typography variant="caption" color="text.secondary">outstanding across families</Typography>
          </Box>
          <Button size="small" startIcon={<Refresh />} onClick={load} disabled={loading}>Refresh</Button>
        </Stack>
      </Box>

      {error && <Alert severity="warning" sx={{ mb: 2 }} action={<Button size="small" onClick={load}>Retry</Button>}>{error}</Alert>}

      {loading ? (
        <Stack spacing={2}>{[0, 1, 2].map((i) => <Skeleton key={i} variant="rounded" height={90} />)}</Stack>
      ) : (
        <Stack spacing={4}>
          {POSTURE_ORDER.filter((s) => (grouped.get(s) || []).length > 0).map((state) => {
            const meta = POSTURE_META[state];
            const list = grouped.get(state) || [];
            return (
              <Box key={state}>
                <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 1.5 }}>
                  <Box sx={{ width: 34, height: 34, borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: `${meta.color}18`, color: meta.color }}>{meta.icon}</Box>
                  <Box>
                    <Typography variant="subtitle1" fontWeight={700}>{meta.heading} <Chip size="small" label={list.length} sx={{ ml: 0.5 }} /></Typography>
                    <Typography variant="caption" color="text.secondary">{meta.blurb}</Typography>
                  </Box>
                </Stack>
                <Stack spacing={1.5}>{list.map(relCard)}</Stack>
              </Box>
            );
          })}
          {(rels || []).length === 0 && (
            <Card><CardContent sx={{ textAlign: 'center', py: 6 }}>
              <Typography variant="subtitle1">No fee relationships yet</Typography>
              <Typography variant="body2" color="text.secondary">Once fees are raised for a term, families appear here by posture.</Typography>
            </CardContent></Card>
          )}
        </Stack>
      )}

      {/* Propose concession */}
      <Dialog open={dialog === 'concession'} onClose={() => setDialog(null)} fullWidth maxWidth="xs">
        <DialogTitle>Propose a concession — {active?.studentName}</DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            The Principal must approve any concession (BR-8). This puts it on their queue.
          </Typography>
          <TextField select fullWidth label="Type" size="small" sx={{ mb: 2 }} value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value as ConcessionType })}>
            <MenuItem value="waiver">Waiver (reduce the amount)</MenuItem>
            <MenuItem value="installment_plan">Installment plan</MenuItem>
            <MenuItem value="extension">Due-date extension</MenuItem>
          </TextField>
          <TextField fullWidth size="small" sx={{ mb: 2 }}
            label={form.type === 'waiver' ? 'Waiver %' : form.type === 'installment_plan' ? 'Number of installments' : 'New due date (YYYY-MM-DD)'}
            value={form.value} onChange={(e) => setForm({ ...form, value: e.target.value })} />
          <TextField fullWidth size="small" label="Reason / note" multiline minRows={2}
            value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialog(null)}>Cancel</Button>
          <Button variant="contained" disabled={busy} onClick={() => active && run(
            () => feeService.proposeConcession(active.relationshipId, {
              type: form.type,
              value: form.type === 'extension' ? form.value : Number(form.value),
              note: form.note,
            }), 'Concession proposed for the Principal')}>Propose</Button>
        </DialogActions>
      </Dialog>

      {/* Record payment */}
      <Dialog open={dialog === 'payment'} onClose={() => setDialog(null)} fullWidth maxWidth="xs">
        <DialogTitle>Record a payment — {active?.studentName}</DialogTitle>
        <DialogContent>
          <TextField fullWidth size="small" type="number" label="Amount (₹)" sx={{ mb: 2, mt: 1 }}
            value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })}
            helperText={active ? `Outstanding ${formatINR(active.outstanding)}` : ''} />
          <TextField select fullWidth size="small" label="Method" value={form.method}
            onChange={(e) => setForm({ ...form, method: e.target.value })}>
            {['upi', 'cash', 'cheque', 'bank_transfer', 'online'].map((m) => <MenuItem key={m} value={m}>{m.replace(/_/g, ' ')}</MenuItem>)}
          </TextField>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialog(null)}>Cancel</Button>
          <Button variant="contained" disabled={busy} onClick={() => active && run(
            () => feeService.recordPayment(active.relationshipId, { amount: Number(form.amount), method: form.method }),
            'Payment recorded — receipt sent')}>Record</Button>
        </DialogActions>
      </Dialog>

      {/* Approve concession */}
      <Dialog open={dialog === 'approve'} onClose={() => setDialog(null)} fullWidth maxWidth="xs">
        <DialogTitle>Approve concession — {active?.studentName}</DialogTitle>
        <DialogContent>
          {active?.proposedConcession && (
            <Alert severity="info" sx={{ mb: 2 }}>
              {String(active.proposedConcession.type).replace(/_/g, ' ')}
              {active.proposedConcession.type === 'waiver' ? ` of ${active.proposedConcession.value}%` : ''}
              {active.proposedConcession.note ? ` — ${active.proposedConcession.note}` : ''}
            </Alert>
          )}
          <TextField fullWidth size="small" label="Approval note" multiline minRows={2}
            value={form.reason} onChange={(e) => setForm({ ...form, reason: e.target.value })} />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialog(null)}>Cancel</Button>
          <Button variant="contained" disabled={busy} onClick={() => active && run(
            () => feeService.approveConcession(active.relationshipId, form.reason), 'Concession approved')}>Approve</Button>
        </DialogActions>
      </Dialog>

      {/* Escalate */}
      <Dialog open={dialog === 'escalate'} onClose={() => setDialog(null)} fullWidth maxWidth="xs">
        <DialogTitle>Escalate to the Principal — {active?.studentName}</DialogTitle>
        <DialogContent>
          <TextField fullWidth size="small" label="What needs their decision?" multiline minRows={2} sx={{ mt: 1 }}
            value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialog(null)}>Cancel</Button>
          <Tooltip title={form.note ? '' : 'Add a short note'}>
            <span><Button variant="contained" disabled={busy || !form.note} onClick={() => active && run(
              () => feeService.escalate(active.relationshipId, form.note), 'Escalated to the Principal')}>Escalate</Button></span>
          </Tooltip>
        </DialogActions>
      </Dialog>
      <Divider sx={{ mt: 4 }} />
      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1 }}>
        One relationship per student per term (single-student scope). Consolidated sibling invoicing is an open decision (CR-3).
      </Typography>
    </Container>
  );
};

export default FeeRelationships;
