import React, { useMemo, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  CardHeader,
  Chip,
  Divider,
  Grid,
  Stack,
  Tab,
  Tabs,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from '@mui/material';
import { AssignmentTurnedIn, PendingActions } from '@mui/icons-material';
import { CertificateStatus, UserRole } from '../../types';
import type { CertificateRequestInput, Certificate } from '../../types';
import { useCertificates } from '../../contexts/CertificateContext';
import { useAuth } from '../../contexts/AuthContext';

type StatusTabValue = CertificateStatus | 'all';

interface FormState extends CertificateRequestInput {}

const initialFormState: FormState = {
  title: '',
  description: '',
  studentId: '',
  studentName: '',
  studentEmail: '',
  className: '',
  notes: '',
};

const requiredFields: Array<keyof FormState> = [
  'title',
  'studentId',
  'studentName',
  'className',
  'description',
];

const statusLabels: Record<CertificateStatus, string> = {
  [CertificateStatus.DRAFT]: 'Draft',
  [CertificateStatus.PENDING_APPROVAL]: 'Pending Approval',
  [CertificateStatus.APPROVED]: 'Approved',
  [CertificateStatus.REJECTED]: 'Rejected',
};

const statusColors: Record<CertificateStatus, 'default' | 'warning' | 'success' | 'error' | 'info'> =
  {
    [CertificateStatus.DRAFT]: 'default',
    [CertificateStatus.PENDING_APPROVAL]: 'warning',
    [CertificateStatus.APPROVED]: 'success',
    [CertificateStatus.REJECTED]: 'error',
  };

const formatDate = (value?: string) => {
  if (!value) return '—';
  try {
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) {
      return value;
    }
    return date.toLocaleDateString();
  } catch {
    return value;
  }
};

const statusTabs: Array<{ value: StatusTabValue; label: string; icon?: React.ReactNode }> = [
  { value: 'all', label: 'All Certificates' },
  { value: CertificateStatus.PENDING_APPROVAL, label: 'Pending Approval', icon: <PendingActions /> },
  { value: CertificateStatus.APPROVED, label: 'Approved', icon: <AssignmentTurnedIn /> },
  { value: CertificateStatus.REJECTED, label: 'Rejected' },
];

const TeacherCertificates: React.FC = () => {
  const { certificates, issueCertificate } = useCertificates();
  const { user } = useAuth();

  const [formState, setFormState] = useState<FormState>(initialFormState);
  const [formErrors, setFormErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [activeTab, setActiveTab] = useState<StatusTabValue>('all');
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const isTeacher = user?.role === UserRole.TEACHER;

  const teacherCertificates = useMemo(() => {
    if (!user) return [];
    return certificates.filter((certificate) => certificate.issuedBy === user.id);
  }, [certificates, user]);

  const filteredCertificates = useMemo(() => {
    if (activeTab === 'all') {
      return teacherCertificates;
    }
    return teacherCertificates.filter((certificate) => certificate.status === activeTab);
  }, [activeTab, teacherCertificates]);

  const certificateQuickStats = useMemo(() => {
    const pending = teacherCertificates.filter(
      (certificate) => certificate.status === CertificateStatus.PENDING_APPROVAL
    ).length;
    const approved = teacherCertificates.filter(
      (certificate) => certificate.status === CertificateStatus.APPROVED
    ).length;
    const rejected = teacherCertificates.filter(
      (certificate) => certificate.status === CertificateStatus.REJECTED
    ).length;

    return { total: teacherCertificates.length, pending, approved, rejected };
  }, [teacherCertificates]);

  const handleInputChange =
    (field: keyof FormState) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const value = event.target.value;
      setFormState((prev) => ({
        ...prev,
        [field]: value,
      }));

      if (requiredFields.includes(field) && value.trim()) {
        setFormErrors((prev) => {
          const updated = { ...prev };
          delete updated[field];
          return updated;
        });
      }
    };

  const validateForm = () => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};

    requiredFields.forEach((field) => {
      if (!formState[field]?.trim()) {
        nextErrors[field] = 'This field is required';
      }
    });

    setFormErrors(nextErrors);

    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!user) {
      setFormErrors({ title: 'You must be logged in as a teacher to issue certificates.' });
      return;
    }

    if (!validateForm()) {
      return;
    }

    issueCertificate(formState, {
      id: user.id,
      name: `${user.firstName} ${user.lastName}`,
    });

    setSuccessMessage('Certificate submitted for admin approval.');
    setFormState(initialFormState);
    setFormErrors({});

    window.setTimeout(() => setSuccessMessage(null), 4000);
  };

  if (!user) {
    return null;
  }

  return (
    <Box sx={{ mt: 4 }}>
      <Stack direction={{ xs: 'column', md: 'row' }} spacing={3}>
        <Card sx={{ flex: 1 }}>
          <CardHeader
            title="Issue New Certificate"
            subheader="Allocate a certificate to a student. The request will be sent to the admin for approval."
          />
          <Divider />
          <CardContent>
            {successMessage && (
              <Alert severity="success" sx={{ mb: 2 }}>
                {successMessage}
              </Alert>
            )}
            {isTeacher === false && (
              <Alert severity="warning" sx={{ mb: 2 }}>
                Only teachers can allocate certificates. You are currently logged in as a different role.
              </Alert>
            )}
            <Box component="form" onSubmit={handleSubmit} noValidate>
              <Grid container spacing={2}>
                <Grid size={{ xs: 12, md: 6 }}>
                  <TextField
                    label="Certificate Title"
                    value={formState.title}
                    onChange={handleInputChange('title')}
                    fullWidth
                    required
                    error={Boolean(formErrors.title)}
                    helperText={formErrors.title}
                  />
                </Grid>
                <Grid size={{ xs: 12, md: 6 }}>
                  <TextField
                    label="Class / Section"
                    value={formState.className}
                    onChange={handleInputChange('className')}
                    fullWidth
                    required
                    error={Boolean(formErrors.className)}
                    helperText={formErrors.className}
                  />
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                  <TextField
                    label="Student ID"
                    value={formState.studentId}
                    onChange={handleInputChange('studentId')}
                    fullWidth
                    required
                    error={Boolean(formErrors.studentId)}
                    helperText={formErrors.studentId}
                  />
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                  <TextField
                    label="Student Name"
                    value={formState.studentName}
                    onChange={handleInputChange('studentName')}
                    fullWidth
                    required
                    error={Boolean(formErrors.studentName)}
                    helperText={formErrors.studentName}
                  />
                </Grid>
                <Grid size={{ xs: 12, md: 4 }}>
                  <TextField
                    label="Student Email"
                    type="email"
                    value={formState.studentEmail}
                    onChange={handleInputChange('studentEmail')}
                    fullWidth
                    helperText="Optional: helps route the certificate to student portal automatically."
                  />
                </Grid>
                <Grid size={12}>
                  <TextField
                    label="Description"
                    value={formState.description}
                    onChange={handleInputChange('description')}
                    fullWidth
                    required
                    multiline
                    minRows={3}
                    error={Boolean(formErrors.description)}
                    helperText={formErrors.description || 'Provide the reason for issuing this certificate.'}
                  />
                </Grid>
                <Grid size={12}>
                  <TextField
                    label="Notes for Admin"
                    value={formState.notes}
                    onChange={handleInputChange('notes')}
                    fullWidth
                    multiline
                    minRows={2}
                    helperText="Optional notes or instructions for the admin reviewing this certificate."
                  />
                </Grid>
                <Grid size={12}>
                  <Button
                    variant="contained"
                    color="primary"
                    type="submit"
                    fullWidth
                    disabled={isTeacher === false}
                    sx={{ py: 1.5, fontWeight: 600 }}
                  >
                    Allocate Certificate for Approval
                  </Button>
                </Grid>
              </Grid>
            </Box>
          </CardContent>
        </Card>

        <Card sx={{ width: { xs: '100%', md: 320 } }}>
          <CardHeader title="Certificate Summary" />
          <Divider />
          <CardContent>
            <Stack spacing={2}>
              <Box>
                <Typography variant="h3" fontWeight={700}>
                  {certificateQuickStats.total}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Total certificates issued
                </Typography>
              </Box>
              <Divider />
              <Stack spacing={1}>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Typography variant="subtitle2">Pending Approval</Typography>
                  <Chip label={certificateQuickStats.pending} color="warning" size="small" />
                </Stack>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Typography variant="subtitle2">Approved</Typography>
                  <Chip label={certificateQuickStats.approved} color="success" size="small" />
                </Stack>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Typography variant="subtitle2">Rejected</Typography>
                  <Chip label={certificateQuickStats.rejected} color="error" size="small" />
                </Stack>
              </Stack>
            </Stack>
          </CardContent>
        </Card>
      </Stack>

      <Card sx={{ mt: 4 }}>
        <CardHeader title="Certificate Requests" subheader="Track the status of certificates you've issued." />
        <Divider />
        <CardContent>
          <Tabs
            value={activeTab}
            onChange={(_, value: StatusTabValue) => setActiveTab(value)}
            variant="scrollable"
            scrollButtons="auto"
            sx={{ mb: 3 }}
          >
            {statusTabs.map((tab) => (
              <Tab
                key={tab.value}
                value={tab.value}
                label={
                  <Stack direction="row" alignItems="center" spacing={1}>
                    {tab.icon}
                    <span>{tab.label}</span>
                  </Stack>
                }
              />
            ))}
          </Tabs>
          {filteredCertificates.length === 0 ? (
            <Alert severity="info">No certificates found for the selected status.</Alert>
          ) : (
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Student</TableCell>
                    <TableCell>Certificate</TableCell>
                    <TableCell align="center">Status</TableCell>
                    <TableCell>Issued On</TableCell>
                    <TableCell>Admin Notes</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {filteredCertificates.map((certificate: Certificate) => (
                    <TableRow key={certificate.id} hover>
                      <TableCell>
                        <Stack spacing={0.5}>
                          <Typography variant="subtitle2" fontWeight={600}>
                            {certificate.studentName}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            ID: {certificate.studentId}
                          </Typography>
                          {certificate.studentEmail && (
                            <Typography variant="caption" color="text.secondary">
                              {certificate.studentEmail}
                            </Typography>
                          )}
                          <Typography variant="caption" color="text.secondary">
                            {certificate.className}
                          </Typography>
                        </Stack>
                      </TableCell>
                      <TableCell>
                        <Typography variant="subtitle2" fontWeight={600}>
                          {certificate.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                          {certificate.description}
                        </Typography>
                      </TableCell>
                      <TableCell align="center">
                        <Chip
                          label={statusLabels[certificate.status]}
                          color={statusColors[certificate.status]}
                          size="small"
                        />
                      </TableCell>
                      <TableCell>
                        <Stack spacing={0.5}>
                          <Typography variant="body2">{formatDate(certificate.issuedOn)}</Typography>
                          {certificate.approvedOn && (
                            <Typography variant="caption" color="success.main">
                              Approved: {formatDate(certificate.approvedOn)}
                            </Typography>
                          )}
                        </Stack>
                      </TableCell>
                      <TableCell>
                        {certificate.status === CertificateStatus.REJECTED && certificate.rejectionReason ? (
                          <Typography variant="body2" color="error.main">
                            Rejected: {certificate.rejectionReason}
                          </Typography>
                        ) : certificate.status === CertificateStatus.APPROVED && certificate.templateName ? (
                          <Stack spacing={0.5}>
                            <Typography variant="body2" color="text.secondary">
                              Template: {certificate.templateName}
                            </Typography>
                            {certificate.templateUrl && (
                              <Typography variant="caption" color="text.secondary">
                                {certificate.templateUrl}
                              </Typography>
                            )}
                          </Stack>
                        ) : certificate.notes ? (
                          <Typography variant="body2" color="text.secondary">
                            {certificate.notes}
                          </Typography>
                        ) : (
                          <Typography variant="body2" color="text.secondary">
                            —
                          </Typography>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          )}
        </CardContent>
      </Card>
    </Box>
  );
};

export default TeacherCertificates;

