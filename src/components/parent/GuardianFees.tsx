import React, { useCallback, useEffect, useState } from 'react';
import {
  Box, Card, CardContent, Container, Typography, Chip, Alert, Stack, Divider,
  LinearProgress, Skeleton, List, ListItem, ListItemText,
} from '@mui/material';
import { CheckCircleRounded, VolunteerActivismOutlined, ReceiptLongOutlined } from '@mui/icons-material';
import { BRAND } from '../../config/brandColors';
import { formatINR, formatDate } from '../../utils/format';
import {
  feeService, admissionErrorMessage,
  type FeeRelationship, type RelationshipState,
} from '../../services';

/**
 * Fees & Support — the Guardian's view of the Fee Relationship (Workflow 3).
 *
 * Deliberately NOT a bill: it shows where the relationship stands, any concession
 * the school has granted, and the receipts — framed as a supportive, two-way
 * relationship, which is the whole point of the workflow.
 */

const MESSAGE: Record<RelationshipState, { tone: 'success' | 'info' | 'warning'; text: string }> = {
  AWAITING: { tone: 'info', text: 'Your term fees are ready. No rush — thank you.' },
  REMINDER: { tone: 'info', text: 'A gentle reminder — whenever it suits you.' },
  FOLLOW_UP: { tone: 'info', text: 'We’d like to help — please reach out if anything makes this difficult.' },
  ESCALATED: { tone: 'info', text: 'Your request is with the Principal for a decision.' },
  CONCESSION: { tone: 'success', text: 'A concession is in place — the school has adjusted your fees.' },
  SETTLED: { tone: 'success', text: 'All settled. Thank you!' },
};

const GuardianFees: React.FC = () => {
  const [rels, setRels] = useState<FeeRelationship[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await feeService.guardianView();
      setRels(res.data.relationships);
      setError(null);
    } catch (err) {
      setError(admissionErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void load(); }, [load]);

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" component="h1" fontWeight={700} sx={{ color: BRAND.navy }}>Fees &amp; Support</Typography>
        <Typography variant="body2" color="text.secondary">
          Where things stand for your child’s fees — and the support available if you need it.
        </Typography>
      </Box>

      {loading ? (
        <Stack spacing={2}>{[0, 1].map((i) => <Skeleton key={i} variant="rounded" height={160} />)}</Stack>
      ) : error ? (
        <Alert severity="warning">{error}</Alert>
      ) : !rels || rels.length === 0 ? (
        <Card><CardContent sx={{ textAlign: 'center', py: 6 }}>
          <CheckCircleRounded sx={{ fontSize: 40, color: BRAND.green, mb: 1 }} />
          <Typography variant="subtitle1">Nothing outstanding</Typography>
          <Typography variant="body2" color="text.secondary">You have no fees due right now.</Typography>
        </CardContent></Card>
      ) : (
        <Stack spacing={2.5}>
          {rels.map((rel) => {
            const msg = MESSAGE[rel.state];
            const paidPct = rel.netAmount > 0 ? Math.min(100, Math.round((rel.paidAmount / rel.netAmount) * 100)) : 100;
            return (
              <Card key={rel.relationshipId}>
                <CardContent>
                  <Stack direction="row" justifyContent="space-between" alignItems="flex-start" flexWrap="wrap" gap={1}>
                    <Box>
                      <Typography variant="h6" fontWeight={700} sx={{ color: BRAND.navy }}>{rel.studentName}</Typography>
                      <Typography variant="body2" color="text.secondary">{rel.term} · Class {rel.grade}-{rel.section}</Typography>
                    </Box>
                    <Box sx={{ textAlign: 'right' }}>
                      <Typography variant="h5" sx={{ color: rel.outstanding > 0 ? BRAND.navy : BRAND.green }}>
                        {rel.outstanding > 0 ? formatINR(rel.outstanding) : 'Settled'}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {rel.outstanding > 0 ? `outstanding of ${formatINR(rel.netAmount)}` : formatINR(rel.feeAmount)}
                      </Typography>
                    </Box>
                  </Stack>

                  <LinearProgress variant="determinate" value={paidPct}
                    sx={{ my: 2, height: 8, borderRadius: 4, bgcolor: `${BRAND.grey}22`, '& .MuiLinearProgress-bar': { bgcolor: BRAND.green, borderRadius: 4 } }} />

                  <Alert severity={msg.tone} icon={rel.state === 'CONCESSION' ? <VolunteerActivismOutlined /> : undefined} sx={{ mb: rel.payments.length ? 2 : 0 }}>
                    {msg.text}
                    {rel.concession && rel.concession.type === 'waiver' && (
                      <> A waiver of {formatINR(rel.waiverAmount)} has been applied.</>
                    )}
                  </Alert>

                  {rel.payments.length > 0 && (
                    <>
                      <Divider sx={{ mb: 1 }} />
                      <Typography variant="subtitle2" sx={{ mb: 0.5 }}>Receipts</Typography>
                      <List dense>
                        {rel.payments.map((p) => (
                          <ListItem key={p.receiptNo} disableGutters secondaryAction={<Chip size="small" icon={<ReceiptLongOutlined />} label={p.receiptNo} variant="outlined" />}>
                            <ListItemText
                              primary={<Typography variant="body2">{formatINR(p.amount)} · {p.method.replace(/_/g, ' ')}</Typography>}
                              secondary={formatDate(p.at)}
                            />
                          </ListItem>
                        ))}
                      </List>
                    </>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </Stack>
      )}
    </Container>
  );
};

export default GuardianFees;
