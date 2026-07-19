import React, { useCallback, useEffect, useState } from 'react';
import {
  Box, Card, CardContent, Typography, Chip, Button, Alert, Skeleton,
  List, ListItem, ListItemText, Divider, Stack, Tooltip,
} from '@mui/material';
import { Refresh, ChevronRight } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { BRAND } from '../../config/brandColors';
import {
  attentionService, admissionErrorMessage,
  type AttentionView, type AttentionCard, type Urgency,
} from '../../services';

/**
 * Principal Attention — the operational answer to
 * "What needs my attention right now?"
 *
 * This component renders ONLY what the backend sends: the cards, their order,
 * their urgency and whether each requires action are all decided by the
 * attention API. No workflow state is calculated here.
 *
 * It is additive — it sits above the existing Principal dashboard widgets and
 * changes none of them.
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

/** One line of detail inside a card — shape varies by card, so keep it defensive. */
const itemLine = (card: AttentionCard, item: AttentionCard['items'][number]): string => {
  if (card.key === 'workflow_failures') {
    return `${item.command ?? 'Command'} blocked — ${item.message ?? item.code ?? 'unknown reason'}`;
  }
  if (card.key === 'documents_pending_verification') {
    return `${item.applicantName ?? 'Applicant'} — ${(item.pending ?? []).join(', ')}`;
  }
  const who = `${item.applicantName ?? 'Applicant'}${item.grade ? ` · Grade ${item.grade}` : ''}`;
  if (card.key === 'offers_expiring_soon' || card.key === 'offers_awaiting_acceptance') {
    const d = item.daysToExpiry;
    const when = d === null || d === undefined ? '' :
      d < 0 ? ' · expired' : d === 0 ? ' · expires today' : ` · ${d} day${d === 1 ? '' : 's'} left`;
    return `${who}${when}`;
  }
  const waiting = item.waitingDays !== undefined
    ? ` · waiting ${item.waitingDays} day${item.waitingDays === 1 ? '' : 's'}` : '';
  return `${who}${waiting}`;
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

  if (loading && !view) {
    return (
      <Box sx={{ mb: 4 }}>
        <Skeleton variant="text" width={280} height={36} />
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' }, gap: 2.5, mt: 1 }}>
          {[0, 1, 2].map((i) => <Skeleton key={i} variant="rounded" height={150} />)}
        </Box>
      </Box>
    );
  }

  if (error) {
    return (
      <Alert severity="warning" sx={{ mb: 4 }} action={<Button size="small" onClick={load}>Retry</Button>}>
        Attention items are unavailable — {error}
      </Alert>
    );
  }

  if (!view) return null;

  // Cards that need doing come first; the rest are collapsed into a quiet row.
  const actionable = view.cards.filter((c) => c.actionRequired);
  const informational = view.cards.filter((c) => !c.actionRequired);
  const completed = view.cards.find((c) => c.key === 'admissions_completed');

  return (
    <Box sx={{ mb: 4 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2, flexWrap: 'wrap', gap: 1 }}>
        <Box>
          <Typography variant="h5" component="h2" fontWeight="bold" sx={{ color: BRAND.navy }}>
            What needs your attention
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {view.actionRequiredTotal === 0
              ? 'Nothing is waiting on you right now.'
              : `${view.actionRequiredTotal} item${view.actionRequiredTotal === 1 ? '' : 's'} waiting on you.`}
          </Typography>
        </Box>
        <Tooltip title="Refresh">
          <Button size="small" startIcon={<Refresh />} onClick={load} disabled={loading}>Refresh</Button>
        </Tooltip>
      </Box>

      {actionable.length === 0 ? (
        <Alert severity="success" sx={{ mb: 2 }}>
          All clear — no admissions are waiting on a decision or blocked.
        </Alert>
      ) : (
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' }, gap: 2.5, mb: 2.5 }}>
          {actionable.map((card) => (
            <Card key={card.key} sx={{ height: '100%', borderLeft: `4px solid ${URGENCY_COLOR[card.urgency]}` }}>
              <CardContent>
                <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 0.5 }}>
                  <Typography variant="subtitle2" color="text.secondary">{card.title}</Typography>
                  <Chip
                    size="small" label={URGENCY_LABEL[card.urgency]}
                    sx={{ bgcolor: URGENCY_COLOR[card.urgency], color: '#fff', fontWeight: 600 }}
                  />
                </Stack>
                <Typography variant="h4" component="div" sx={{ mb: 0.5 }}>{card.count}</Typography>
                <Typography variant="caption" color="text.secondary">{card.action}</Typography>

                <List dense sx={{ mt: 1 }}>
                  {card.items.slice(0, 3).map((item, i) => (
                    <ListItem key={i} disableGutters sx={{ py: 0.25 }}>
                      <ListItemText
                        primary={<Typography variant="body2">{itemLine(card, item)}</Typography>}
                      />
                    </ListItem>
                  ))}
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
                {card.key !== 'workflow_failures' && (
                  <Button size="small" endIcon={<ChevronRight />} sx={{ mt: 1 }} onClick={() => navigate('/admission')}>
                    Open admissions
                  </Button>
                )}
              </CardContent>
            </Card>
          ))}
        </Box>
      )}

      {/* Quiet row: acknowledged / informational only */}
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

      <Card>
        <CardContent>
          <Typography variant="subtitle1" fontWeight="bold" sx={{ color: BRAND.navy, mb: 1 }}>
            Recent activity
          </Typography>
          {view.activity.length === 0 ? (
            <Typography variant="body2" color="text.secondary">No admission activity yet.</Typography>
          ) : (
            <List dense>
              {view.activity.slice(0, 8).map((a, i) => (
                <React.Fragment key={`${a.at}-${i}`}>
                  <ListItem disableGutters sx={{ py: 0.5 }}>
                    <ListItemText
                      primary={
                        <Typography variant="body2">
                          <strong>{a.event}</strong>{a.applicantName ? ` — ${a.applicantName}` : ''}
                        </Typography>
                      }
                      secondary={<Typography variant="caption" color="text.secondary">{a.summary}</Typography>}
                    />
                  </ListItem>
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
