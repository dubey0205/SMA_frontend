import React, { useCallback, useEffect, useState } from 'react';
import {
  Box, Card, CardContent, Container, Typography, Button, TextField, MenuItem,
  Stepper, Step, StepLabel, Chip, Alert, Divider, CircularProgress, Stack,
  List, ListItem, ListItemText, Grid,
} from '@mui/material';
import { toast } from 'react-hot-toast';
import { BRAND } from '../../config/brandColors';
import {
  admissionService, admissionErrorMessage, fieldErrors,
  type AdmissionState, type AdmissionStatus, type TimelineEntry,
  type CreateEnquiryInput, type GuardianRelationship,
} from '../../services';

const NAVY = BRAND.navy;

/**
 * Admission — the Student Admission workflow (Workflow 1).
 *
 * This screen is deliberately a thin reflection of the backend: it renders the
 * workflow state the platform reports and enables actions from `allowedCommands`.
 * It contains no sequencing logic of its own — the backend workflow engine
 * decides what may happen next, so the UI can never get the journey wrong.
 *
 * All communication goes through `admissionService`; there is no fetch here.
 */

const STEPS: { label: string; states: AdmissionState[] }[] = [
  { label: 'Enquiry', states: ['ENQUIRY'] },
  { label: 'Application', states: ['APPLICATION_SUBMITTED'] },
  { label: 'Assessment', states: ['ASSESSMENT_SCHEDULED', 'ASSESSMENT_COMPLETED'] },
  { label: 'Offer', states: ['OFFERED'] },
  { label: 'Acceptance & Seat', states: ['OFFER_ACCEPTED'] },
  { label: 'Payment', states: ['PAYMENT_RECEIVED'] },
  { label: 'Completed', states: ['COMPLETED'] },
];

const activeStepFor = (state?: AdmissionState) =>
  state ? Math.max(0, STEPS.findIndex((s) => s.states.includes(state))) : 0;

const RELATIONSHIPS: { value: GuardianRelationship; label: string }[] = [
  { value: 'mother', label: 'Mother' },
  { value: 'father', label: 'Father' },
  { value: 'grandparent', label: 'Grandparent' },
  { value: 'legal_guardian', label: 'Legal Guardian' },
  { value: 'other', label: 'Other' },
];

const emptyEnquiry: CreateEnquiryInput = {
  firstName: '', lastName: '', dateOfBirth: '', gradeApplyingFor: '',
  guardianFirstName: '', guardianLastName: '', guardianEmail: '',
  guardianPhone: '', guardianRelationship: 'mother',
};

const AdmissionWorkflow: React.FC = () => {
  const [admissionId, setAdmissionId] = useState<string | null>(null);
  const [status, setStatus] = useState<AdmissionStatus | null>(null);
  const [timeline, setTimeline] = useState<TimelineEntry[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Step inputs
  const [enquiry, setEnquiry] = useState<CreateEnquiryInput>(emptyEnquiry);
  const [documents, setDocuments] = useState('birth_certificate, photo');
  const [scheduledAt, setScheduledAt] = useState('');
  const [outcome, setOutcome] = useState<'recommended' | 'not_recommended' | 'hold'>('recommended');
  const [tokenAmount, setTokenAmount] = useState('5000');
  const [feeAmount, setFeeAmount] = useState('45000');
  const [completed, setCompleted] = useState<{ admissionNumber: string; grade: string; section: string } | null>(null);

  const can = (command: string) => Boolean(status?.allowedCommands.includes(command));

  const refresh = useCallback(async (id: string) => {
    try {
      const [s, t] = await Promise.all([admissionService.getStatus(id), admissionService.getTimeline(id)]);
      setStatus(s.data);
      setTimeline(t.data.entries);
    } catch (err) {
      // Timeline/status need staff permission; surface it but keep the screen usable.
      setError(admissionErrorMessage(err));
    }
  }, []);

  useEffect(() => { if (admissionId) void refresh(admissionId); }, [admissionId, refresh]);

  /** Every action funnels through here so error handling is uniform. */
  const run = async (fn: () => Promise<void>, successMessage: string) => {
    setBusy(true); setError(null); setErrors({});
    try {
      await fn();
      toast.success(successMessage);
    } catch (err) {
      setError(admissionErrorMessage(err));
      setErrors(fieldErrors(err));
      toast.error(admissionErrorMessage(err));
    } finally {
      setBusy(false);
    }
  };

  const startEnquiry = () => run(async () => {
    const res = await admissionService.createEnquiry(enquiry);
    setAdmissionId(res.data.admissionId);
    await refresh(res.data.admissionId);
  }, 'Enquiry created');

  const submitApplication = () => run(async () => {
    const docs = documents.split(',').map((d) => d.trim()).filter(Boolean);
    await admissionService.submitApplication(admissionId!, docs);
    await refresh(admissionId!);
  }, 'Application submitted');

  const scheduleAssessment = () => run(async () => {
    await admissionService.scheduleAssessment(admissionId!, scheduledAt);
    await refresh(admissionId!);
  }, 'Assessment scheduled');

  const evaluateAssessment = () => run(async () => {
    await admissionService.evaluateAssessment(admissionId!, outcome);
    await refresh(admissionId!);
  }, 'Assessment recorded');

  const generateOffer = () => run(async () => {
    const res = await admissionService.generateOffer(admissionId!);
    setTokenAmount(String(res.data.tokenAmount));
    await refresh(admissionId!);
  }, 'Offer generated');

  const acceptOffer = () => run(async () => {
    const amount = Number(tokenAmount);
    const res = await admissionService.acceptOffer(
      admissionId!, amount > 0 ? { amount, reference: `TOKEN-${Date.now()}` } : undefined,
    );
    setFeeAmount(String(res.data.admissionFeeAmount));
    await refresh(admissionId!);
  }, 'Offer accepted — seat reserved');

  const receivePayment = () => run(async () => {
    await admissionService.receivePayment(admissionId!, { amount: Number(feeAmount), reference: `PAY-${Date.now()}` });
    await refresh(admissionId!);
  }, 'Payment recorded');

  const completeAdmission = () => run(async () => {
    const res = await admissionService.completeAdmission(admissionId!);
    setCompleted({
      admissionNumber: res.data.admissionNumber,
      grade: res.data.classAllocation.grade,
      section: res.data.classAllocation.section,
    });
    await refresh(admissionId!);
  }, 'Admission completed');

  const reset = () => {
    setAdmissionId(null); setStatus(null); setTimeline([]); setCompleted(null);
    setEnquiry(emptyEnquiry); setError(null); setErrors({});
  };

  const field = (name: keyof CreateEnquiryInput, label: string, type = 'text') => (
    <TextField
      fullWidth size="small" label={label} type={type}
      InputLabelProps={type === 'date' ? { shrink: true } : undefined}
      value={enquiry[name] ?? ''}
      onChange={(e) => setEnquiry({ ...enquiry, [name]: e.target.value })}
      error={Boolean(errors[name])}
      helperText={errors[name]}
    />
  );

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: { xs: 'flex-start', sm: 'center' }, flexDirection: { xs: 'column', sm: 'row' }, gap: 2, mb: 4 }}>
        <Box>
          <Typography variant="h4" component="h1" fontWeight="bold" sx={{ color: NAVY }}>
            Admission
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Student admission workflow — from enquiry to first-day readiness.
          </Typography>
        </Box>
        <Stack direction="row" spacing={1} alignItems="center">
          {status && <Chip label={status.state.replace(/_/g, ' ')} sx={{ bgcolor: NAVY, color: '#fff', fontWeight: 600 }} />}
          {admissionId && <Button variant="outlined" onClick={reset}>New admission</Button>}
        </Stack>
      </Box>

      <Stepper activeStep={activeStepFor(status?.state)} alternativeLabel sx={{ mb: 4 }}>
        {STEPS.map((s) => <Step key={s.label}><StepLabel>{s.label}</StepLabel></Step>)}
      </Stepper>

      {error && <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError(null)}>{error}</Alert>}
      {completed && (
        <Alert severity="success" sx={{ mb: 3 }}>
          Admission completed — admission number <strong>{completed.admissionNumber}</strong>,
          allocated to grade {completed.grade} section {completed.section}. Guardian account created.
        </Alert>
      )}

      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 7 }}>
          <Card>
            <CardContent>
              {!admissionId && (
                <>
                  <Typography variant="h6" fontWeight="bold" sx={{ color: NAVY, mb: 2 }}>New enquiry</Typography>
                  <Grid container spacing={2}>
                    <Grid size={{ xs: 12, sm: 6 }}>{field('firstName', 'Student first name')}</Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>{field('lastName', 'Student last name')}</Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>{field('dateOfBirth', 'Date of birth', 'date')}</Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>{field('gradeApplyingFor', 'Grade applying for')}</Grid>
                    <Grid size={{ xs: 12 }}><Divider sx={{ my: 1 }}><Chip label="Guardian" size="small" /></Divider></Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>{field('guardianFirstName', 'Guardian first name')}</Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>{field('guardianLastName', 'Guardian last name')}</Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>{field('guardianEmail', 'Guardian email')}</Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>{field('guardianPhone', 'Guardian phone')}</Grid>
                    <Grid size={{ xs: 12, sm: 6 }}>
                      <TextField
                        select fullWidth size="small" label="Relationship"
                        value={enquiry.guardianRelationship}
                        onChange={(e) => setEnquiry({ ...enquiry, guardianRelationship: e.target.value as GuardianRelationship })}
                      >
                        {RELATIONSHIPS.map((r) => <MenuItem key={r.value} value={r.value}>{r.label}</MenuItem>)}
                      </TextField>
                    </Grid>
                  </Grid>
                  <Button variant="contained" sx={{ mt: 3, bgcolor: NAVY }} disabled={busy} onClick={startEnquiry}>
                    {busy ? <CircularProgress size={22} color="inherit" /> : 'Create enquiry'}
                  </Button>
                </>
              )}

              {admissionId && (
                <>
                  <Typography variant="h6" fontWeight="bold" sx={{ color: NAVY, mb: 1 }}>Next step</Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    Available actions come from the workflow engine.
                  </Typography>

                  <Stack spacing={2}>
                    {can('SUBMIT_APPLICATION') && (
                      <Box>
                        <TextField
                          fullWidth size="small" label="Documents supplied (comma separated)"
                          value={documents} onChange={(e) => setDocuments(e.target.value)}
                        />
                        <Button variant="contained" sx={{ mt: 1, bgcolor: NAVY }} disabled={busy} onClick={submitApplication}>
                          Submit application
                        </Button>
                      </Box>
                    )}

                    {can('SCHEDULE_ASSESSMENT') && (
                      <Box>
                        <TextField
                          fullWidth size="small" type="datetime-local" label="Assessment date & time"
                          InputLabelProps={{ shrink: true }}
                          value={scheduledAt} onChange={(e) => setScheduledAt(e.target.value)}
                        />
                        <Button variant="contained" sx={{ mt: 1, bgcolor: NAVY }} disabled={busy || !scheduledAt} onClick={scheduleAssessment}>
                          Schedule assessment
                        </Button>
                      </Box>
                    )}

                    {can('EVALUATE_ASSESSMENT') && (
                      <Box>
                        <TextField
                          select fullWidth size="small" label="Assessment outcome"
                          value={outcome} onChange={(e) => setOutcome(e.target.value as typeof outcome)}
                        >
                          <MenuItem value="recommended">Recommended</MenuItem>
                          <MenuItem value="not_recommended">Not recommended</MenuItem>
                          <MenuItem value="hold">Hold</MenuItem>
                        </TextField>
                        <Button variant="contained" sx={{ mt: 1, bgcolor: NAVY }} disabled={busy} onClick={evaluateAssessment}>
                          Record outcome
                        </Button>
                      </Box>
                    )}

                    {can('GENERATE_OFFER') && (
                      <Button variant="contained" sx={{ bgcolor: NAVY }} disabled={busy} onClick={generateOffer}>
                        Generate offer
                      </Button>
                    )}

                    {can('ACCEPT_OFFER') && (
                      <Box>
                        <TextField
                          fullWidth size="small" label="Token payment amount"
                          value={tokenAmount} onChange={(e) => setTokenAmount(e.target.value)}
                          helperText="An offer alone does not reserve a seat — the token payment does."
                        />
                        <Button variant="contained" sx={{ mt: 1, bgcolor: NAVY }} disabled={busy} onClick={acceptOffer}>
                          Accept offer & reserve seat
                        </Button>
                      </Box>
                    )}

                    {can('RECEIVE_PAYMENT') && (
                      <Box>
                        <TextField
                          fullWidth size="small" label="Admission fee amount"
                          value={feeAmount} onChange={(e) => setFeeAmount(e.target.value)}
                        />
                        <Button variant="contained" sx={{ mt: 1, bgcolor: NAVY }} disabled={busy} onClick={receivePayment}>
                          Record payment
                        </Button>
                      </Box>
                    )}

                    {can('COMPLETE_ADMISSION') && (
                      <Button variant="contained" sx={{ bgcolor: BRAND.green }} disabled={busy} onClick={completeAdmission}>
                        Complete admission
                      </Button>
                    )}

                    {status?.state === 'COMPLETED' && (
                      <Typography variant="body2" color="text.secondary">
                        This admission is complete. Start a new admission to continue.
                      </Typography>
                    )}
                  </Stack>
                </>
              )}
            </CardContent>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 5 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight="bold" sx={{ color: NAVY, mb: 1 }}>Admission timeline</Typography>
              {timeline.length === 0 ? (
                <Typography variant="body2" color="text.secondary">
                  {admissionId ? 'No entries yet.' : 'Create an enquiry to begin.'}
                </Typography>
              ) : (
                <List dense>
                  {timeline.map((e, i) => (
                    <ListItem key={`${e.at}-${i}`} disableGutters>
                      <ListItemText
                        primary={<Typography variant="body2" fontWeight={600}>{e.event}</Typography>}
                        secondary={<Typography variant="caption" color="text.secondary">{e.summary}</Typography>}
                      />
                    </ListItem>
                  ))}
                </List>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
};

export default AdmissionWorkflow;
