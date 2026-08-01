import React, { useCallback, useEffect, useState } from 'react';
import {
  Box, Card, CardContent, Typography, Chip, Button, Alert, Skeleton,
  List, ListItemButton, ListItemText, Divider, Stack, Tooltip, CircularProgress,
} from '@mui/material';
import { Refresh, ChevronRight, CheckCircleRounded } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { BRAND } from '../../config/brandColors';
import { toParentTerm, formatINR } from '../../utils/format';
import {
  attentionService, admissionErrorMessage,
  type AttentionView, type AttentionCard, type AttentionItem, type Urgency,
} from '../../services';

/** "CREATE_ENQUIRY" → "Create enquiry" — never show raw command enums. */
const humanizeCommand = (cmd?: string) =>
  cmd ? cmd.charAt(0) + cmd.slice(1).toLowerCase().replace(/_/g, ' ') : 'A step';

/**
 * Principal Attention — the operational answer to
 * "What needs my attention right now?"
 *
 * This component renders ONLY what the backend sends: the cards, their order,
 * their urgency and whether each requires action are all decided by the
 * attention API. No workflow state is calculated here. Its one piece of local
 * intelligence is presentation: it deep-links each item to the exact admission
 * so a decision is one click away, and it emphasises what is overdue.
 */

const URGENCY_COLOR: Record<Urgency, string> = {
  critical: BRAND.red,
  high: BRAND.amber,
  normal: BRAND.blue,
  info: BRAND.grey,
};

const URGENCY_LABEL: Record<Urgency, string> = {
  critical: 'Act now',
  high: 'Needs attention',
  normal: 'Review',
  info: 'For information',
};

// A short, action-first verb per card — "Review & decide", not "Open admissions".
const CTA_VERB: Record<string, string> = {
  admissions_awaiting_decision: 'Review & decide',
  offers_awaiting_acceptance: 'View offer',
  offers_expiring_soon: 'Follow up',
  seats_held_admission_unfinished: 'Complete admission',
  documents_pending_verification: 'Verify documents',
  attendance_not_submitted: 'Open attendance',
  attendance_at_risk: 'Review',
  attendance_watch: 'Review',
  attendance_absent_today: 'Open attendance',
  fee_decisions: 'Review & decide',
  fee_follow_ups: 'Open fees',
  fee_reminders_due: 'Open fees',
  dev_needs_support: 'Review support',
  dev_awaiting_approval: 'Review & approve',
  dev_due_review: 'Record review',
  dev_no_improvement: 'Reshape / escalate',
  dev_ready_recognition: 'Recognise',
};

/** Where a card/activity routes, by the workflow that raised it. */
const routeForSource = (source?: string) =>
  source === 'attendance' ? '/attendance'
    : source === 'fees' ? '/fees'
      : source === 'development' ? '/development'
        : '/admission';

/** One line of detail inside a card, plus whether it is time-critical. */
const describeItem = (card: AttentionCard, item: AttentionItem): { text: string; urgent: boolean } => {
  if (card.key === 'workflow_failures') {
    return { text: `${humanizeCommand(item.command)} blocked — ${toParentTerm(item.message ?? item.code ?? 'unknown reason')}`, urgent: true };
  }
  // Attendance cards (second workflow) — different item shapes.
  if (card.source === 'attendance') {
    if (card.key === 'attendance_at_risk') {
      return { text: `${item.applicantName} · Class ${item.grade}-${item.section} · ${item.percent}% present`, urgent: true };
    }
    if (card.key === 'attendance_watch') {
      return { text: `${item.applicantName} · Class ${item.grade}-${item.section} · ${item.consecutive} days absent in a row`, urgent: true };
    }
    if (card.key === 'attendance_not_submitted') {
      return { text: `${item.applicantName} · ${item.state === 'OPEN' ? 'in progress' : 'not started'}`, urgent: card.urgency === 'critical' };
    }
    return { text: `${item.applicantName}${item.grade ? ` · Class ${item.grade}-${item.section}` : ''}`, urgent: false };
  }
  // Fee relationship cards (third workflow) — money + posture.
  if (card.source === 'fees') {
    const amount = item.outstanding !== undefined ? formatINR(item.outstanding) : '';
    const note = item.note ? ` · ${item.note}` : '';
    return { text: `${item.applicantName} · ${amount}${note}`, urgent: card.key === 'fee_decisions' || card.key === 'fee_follow_ups' };
  }
  // Student development cards (fourth workflow) — support & growth.
  if (card.source === 'development') {
    const who = `${item.applicantName}${item.grade ? ` · Class ${item.grade}-${item.section}` : ''}`;
    const note = item.note ? ` · ${item.note}` : '';
    const positive = card.key === 'dev_ready_recognition' || card.key === 'dev_recognised';
    return { text: `${who}${note}`, urgent: !positive && (card.key === 'dev_awaiting_approval' || card.key === 'dev_needs_support' || card.key === 'dev_no_improvement') };
  }
  if (card.key === 'documents_pending_verification') {
    return { text: `${item.applicantName ?? 'Applicant'} — ${(item.pending ?? []).join(', ')}`, urgent: false };
  }
  const who = `${item.applicantName ?? 'Applicant'}${item.grade ? ` · Grade ${item.grade}` : ''}`;
  if (card.key === 'offers_expiring_soon' || card.key === 'offers_awaiting_acceptance') {
    const d = item.daysToExpiry;
    if (d === null || d === undefined) return { text: who, urgent: false };
    if (d < 0) return { text: `${who} · expired`, urgent: true };
    if (d === 0) return { text: `${who} · expires today`, urgent: true };
    return { text: `${who} · ${d} day${d === 1 ? '' : 's'} left`, urgent: d <= 1 };
  }
  const waiting = item.waitingDays !== undefined
    ? ` · waiting ${item.waitingDays} day${item.waitingDays === 1 ? '' : 's'}` : '';
  return { text: `${who}${waiting}`, urgent: (item.waitingDays ?? 0) >= 3 };
};

const PrincipalAttention: React.FC = () => {
  const navigate = useNavigate();
  const [view, setView] = useState<AttentionView | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await attentionService.getPrincipalAttention();
      setView(res.data);
      setError(null);
    } catch (err) {
      setError(admissionErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  /** Route a card/item to the workflow that raised it. */
  const openCard = (source?: string, admissionId?: string) => {
    const base = routeForSource(source);
    navigate(base === '/admission' && admissionId ? `/admission?id=${admissionId}` : base);
  };

  const Header = ({ subtitle }: { subtitle: string }) => (
    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2, flexWrap: 'wrap', gap: 1 }}>
      <Box>
        <Typography variant="h4" component="h2" sx={{ color: BRAND.navy }}>
          What needs your attention
        </Typography>
        <Typography variant="body2" color="text.secondary">{subtitle}</Typography>
      </Box>
      <Tooltip title="Refresh">
        <span>
          <Button
            size="small" startIcon={loading ? <CircularProgress size={15} color="inherit" /> : <Refresh />}
            onClick={load} disabled={loading}
          >
            {loading ? 'Refreshing' : 'Refresh'}
          </Button>
        </span>
      </Tooltip>
    </Box>
  );

  if (loading && !view) {
    return (
      <Box sx={{ mb: 4 }}>
        <Skeleton variant="text" width={320} height={44} />
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' }, gap: 2.5, mt: 1 }}>
          {[0, 1, 2].map((i) => <Skeleton key={i} variant="rounded" height={180} />)}
        </Box>
      </Box>
    );
  }

  // Resilient error: keep the hero heading; degrade only the content area.
  if (error && !view) {
    return (
      <Box sx={{ mb: 4 }}>
        <Header subtitle="Live attention is reconnecting…" />
        <Alert severity="warning" action={<Button size="small" onClick={load}>Retry</Button>}>
          Couldn’t load live attention — {error}
        </Alert>
      </Box>
    );
  }

  if (!view) return null;

  // Cards that need doing come first; the rest are collapsed into a quiet row.
  const actionable = view.cards.filter((c) => c.actionRequired);
  const informational = view.cards.filter((c) => !c.actionRequired);
  const completed = view.cards.find((c) => c.key === 'admissions_completed');

  const subtitle = view.actionRequiredTotal === 0
    ? 'You’re all caught up.'
    : `${view.actionRequiredTotal} item${view.actionRequiredTotal === 1 ? '' : 's'} waiting on your decision.`;

  return (
    <Box sx={{ mb: 4 }}>
      <Header subtitle={subtitle} />

      {actionable.length === 0 ? (
        <Card sx={{ mb: 2.5, borderColor: BRAND.green, bgcolor: 'rgba(22,163,74,0.04)' }}>
          <CardContent sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <CheckCircleRounded sx={{ color: BRAND.green, fontSize: 32 }} />
            <Box>
              <Typography variant="subtitle1" sx={{ color: BRAND.navy }}>Nothing is waiting on you right now</Typography>
              <Typography variant="body2" color="text.secondary">
                As work comes in — admissions to decide, registers to take, students to watch — it will appear here automatically.
              </Typography>
            </Box>
          </CardContent>
        </Card>
      ) : (
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' }, gap: 2.5, mb: 2.5 }}>
          {actionable.map((card) => {
            const linkable = card.key !== 'workflow_failures';
            return (
              <Card key={card.key} sx={{ height: '100%', borderLeft: `4px solid ${URGENCY_COLOR[card.urgency]}` }}>
                <CardContent>
                  <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 0.5 }}>
                    <Typography variant="subtitle2" color="text.secondary">{card.title}</Typography>
                    <Chip
                      size="small" label={URGENCY_LABEL[card.urgency]}
                      sx={{ bgcolor: URGENCY_COLOR[card.urgency], color: '#fff', fontWeight: 600 }}
                    />
                  </Stack>
                  <Typography variant="h3" component="div" sx={{ mb: 0.5 }}>{card.count}</Typography>
                  <Typography variant="caption" color="text.secondary">{card.action}</Typography>

                  <List dense sx={{ mt: 1 }}>
                    {card.items.slice(0, 3).map((item, i) => {
                      const { text, urgent } = describeItem(card, item);
                      return (
                        <ListItemButton
                          key={i}
                          disableGutters
                          sx={{ py: 0.25, px: 0.5, borderRadius: 1 }}
                          onClick={() => linkable && openCard(card.source, item.admissionId)}
                          disabled={!linkable}
                        >
                          <ListItemText
                            primary={
                              <Typography variant="body2" sx={urgent ? { color: BRAND.red, fontWeight: 600 } : undefined}>
                                {text}
                              </Typography>
                            }
                          />
                          {linkable && <ChevronRight fontSize="small" sx={{ color: 'text.disabled' }} />}
                        </ListItemButton>
                      );
                    })}
                  </List>
                  {card.items.length > 3 && (
                    <Typography variant="caption" color="text.secondary">
                      +{card.items.length - 3} more
                    </Typography>
                  )}
                  {card.note && (
                    <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1, fontStyle: 'italic' }}>
                      {card.note}
                    </Typography>
                  )}
                  {linkable && (
                    <Button
                      size="small" endIcon={<ChevronRight />} sx={{ mt: 1 }}
                      onClick={() => openCard(card.source, card.items[0]?.admissionId)}
                    >
                      {CTA_VERB[card.key] ?? 'Open'}
                    </Button>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </Box>
      )}

      {/* Quiet row: acknowledged / informational only */}
      {(informational.some((c) => c.key !== 'admissions_completed') || completed?.summary) && (
        <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ mb: 2 }}>
          {informational.filter((c) => c.key !== 'admissions_completed').map((c) => (
            <Chip key={c.key} size="small" variant="outlined" label={`${c.title}: ${c.count}`} />
          ))}
          {completed?.summary && (
            <Chip
              size="small" variant="outlined"
              label={`Completed — today ${completed.summary.today}, this month ${completed.summary.thisMonth}`}
              sx={{ borderColor: BRAND.green, color: BRAND.green }}
            />
          )}
        </Stack>
      )}

      <Card>
        <CardContent>
          <Typography variant="subtitle1" sx={{ color: BRAND.navy, mb: 1 }}>
            Recent activity
          </Typography>
          {view.activity.length === 0 ? (
            <Typography variant="body2" color="text.secondary">No recent activity yet.</Typography>
          ) : (
            <List dense>
              {view.activity.slice(0, 8).map((a, i) => (
                <React.Fragment key={`${a.at}-${i}`}>
                  <ListItemButton
                    disableGutters
                    sx={{ py: 0.5, px: 0.5, borderRadius: 1 }}
                    onClick={() => openCard(a.source, a.admissionId)}
                    disabled={a.source !== 'attendance' && !a.admissionId}
                  >
                    <ListItemText
                      primary={
                        <Typography variant="body2">
                          <strong>{a.event}</strong>{a.applicantName ? ` — ${a.applicantName}` : ''}
                        </Typography>
                      }
                      secondary={<Typography variant="caption" color="text.secondary">{a.summary}</Typography>}
                    />
                  </ListItemButton>
                  {i < Math.min(view.activity.length, 8) - 1 && <Divider component="li" />}
                </React.Fragment>
              ))}
            </List>
          )}
        </CardContent>
      </Card>
    </Box>
  );
};

export default PrincipalAttention;
