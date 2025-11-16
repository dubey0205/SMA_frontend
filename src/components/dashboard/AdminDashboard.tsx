import React, { useEffect, useMemo, useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Avatar,
  Chip,
  IconButton,
  Button,
  Alert,
  Divider,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
} from '@mui/material';
import {
  People,
  School,
  Assessment,
  Payment,
  TrendingUp,
  TrendingDown,
  MoreVert,
  Add,
} from '@mui/icons-material';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from 'recharts';
import { useCertificates } from '../../contexts/CertificateContext';
import { useAuth } from '../../contexts/AuthContext';
import { CertificateStatus } from '../../types';
import type { Certificate } from '../../types';

const AdminDashboard: React.FC = () => {
  const { certificates, approveCertificate, rejectCertificate } = useCertificates();
  const { user } = useAuth();
  const [actionFeedback, setActionFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [rejectDialogOpen, setRejectDialogOpen] = useState(false);
  const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null);
  const [rejectionReason, setRejectionReason] = useState('');
  const [reasonError, setReasonError] = useState('');
  const [templateDialogOpen, setTemplateDialogOpen] = useState(false);
  const [templateCertificate, setTemplateCertificate] = useState<Certificate | null>(null);
  const [templateName, setTemplateName] = useState('');
  const [templateUrl, setTemplateUrl] = useState('');
  const [templateErrors, setTemplateErrors] = useState<{ templateName?: string; templateUrl?: string }>({});

  // Mock data for charts
  const attendanceData = [
    { month: 'Jan', present: 95, absent: 5 },
    { month: 'Feb', present: 92, absent: 8 },
    { month: 'Mar', present: 88, absent: 12 },
    { month: 'Apr', present: 94, absent: 6 },
    { month: 'May', present: 91, absent: 9 },
    { month: 'Jun', present: 96, absent: 4 },
  ];

  const feeCollectionData = [
    { month: 'Jan', collected: 45000, pending: 5000 },
    { month: 'Feb', collected: 48000, pending: 2000 },
    { month: 'Mar', collected: 42000, pending: 8000 },
    { month: 'Apr', collected: 46000, pending: 4000 },
    { month: 'May', collected: 44000, pending: 6000 },
    { month: 'Jun', collected: 50000, pending: 0 },
  ];

  const gradeDistribution = [
    { name: 'A+', value: 25, color: '#10b981' },
    { name: 'A', value: 35, color: '#1E40AF' },
    { name: 'B+', value: 20, color: '#3B82F6' },
    { name: 'B', value: 15, color: '#60A5FA' },
    { name: 'C', value: 5, color: '#6B7280' },
  ];

  const recentActivities = [
    {
      id: '1',
      type: 'New Student',
      description: 'Emma Johnson enrolled in Grade 10',
      timestamp: '2 hours ago',
      status: 'completed',
    },
    {
      id: '2',
      type: 'Fee Payment',
      description: 'Payment received from Mike Smith',
      timestamp: '4 hours ago',
      status: 'completed',
    },
    {
      id: '3',
      type: 'Exam Result',
      description: 'Mid-term results published',
      timestamp: '1 day ago',
      status: 'completed',
    },
    {
      id: '4',
      type: 'Attendance',
      description: 'Daily attendance marked',
      timestamp: '2 days ago',
      status: 'completed',
    },
  ];

  const statsCards = [
    {
      title: 'Total Students',
      value: '1,234',
      change: '+12%',
      changeType: 'increase',
      icon: <People />,
      color: '#1E40AF',
    },
    {
      title: 'Total Teachers',
      value: '89',
      change: '+5%',
      changeType: 'increase',
      icon: <School />,
      color: '#3B82F6',
    },
    {
      title: 'Attendance Rate',
      value: '94.2%',
      change: '+2.1%',
      changeType: 'increase',
      icon: <Assessment />,
      color: '#60A5FA',
    },
    {
      title: 'Fee Collection',
      value: '$275,000',
      change: '+8.5%',
      changeType: 'increase',
      icon: <Payment />,
      color: '#6B7280',
    },
  ];

  const formatDate = (value?: string) => {
    if (!value) return '—';
    try {
      const parsed = new Date(value);
      if (Number.isNaN(parsed.getTime())) {
        return value;
      }
      return parsed.toLocaleString();
    } catch {
      return value;
    }
  };

  const pendingCertificates = useMemo(
    () => certificates.filter((certificate) => certificate.status === CertificateStatus.PENDING_APPROVAL),
    [certificates]
  );

  const approvedCertificates = useMemo(
    () => certificates.filter((certificate) => certificate.status === CertificateStatus.APPROVED),
    [certificates]
  );

  const openTemplateDialog = (certificate: Certificate) => {
    setTemplateCertificate(certificate);
    setTemplateName(certificate.templateName ?? '');
    setTemplateUrl(certificate.templateUrl ?? '');
    setTemplateErrors({});
    setTemplateDialogOpen(true);
  };

  const handleConfirmApprove = () => {
    if (!templateCertificate || !user) {
      setActionFeedback({ type: 'error', message: 'You must be logged in as an admin to approve certificates.' });
      return;
    }

    const trimmedName = templateName.trim();
    const trimmedUrl = templateUrl.trim();
    const errors: { templateName?: string; templateUrl?: string } = {};

    if (!trimmedName) {
      errors.templateName = 'Provide a template name';
    }

    if (!trimmedUrl) {
      errors.templateUrl = 'Provide a shareable template link';
    } else {
      try {
        new URL(trimmedUrl);
      } catch {
        errors.templateUrl = 'Enter a valid URL';
      }
    }

    if (Object.keys(errors).length > 0) {
      setTemplateErrors(errors);
      return;
    }

    approveCertificate(
      templateCertificate.id,
      {
        id: user.id,
        name: `${user.firstName} ${user.lastName}`,
      },
      {
        templateName: trimmedName,
        templateUrl: trimmedUrl,
      }
    );

    setActionFeedback({
      type: 'success',
      message: `Approved certificate "${templateCertificate.title}" for ${templateCertificate.studentName}.`,
    });

    setTemplateDialogOpen(false);
    setTemplateCertificate(null);
    setTemplateName('');
    setTemplateUrl('');
    setTemplateErrors({});
  };

  const handleOpenRejectDialog = (certificate: Certificate) => {
    setSelectedCertificate(certificate);
    setRejectionReason('');
    setReasonError('');
    setRejectDialogOpen(true);
  };

  const handleCloseRejectDialog = () => {
    setRejectDialogOpen(false);
    setSelectedCertificate(null);
    setRejectionReason('');
    setReasonError('');
  };

  const handleCloseTemplateDialog = () => {
    setTemplateDialogOpen(false);
    setTemplateCertificate(null);
    setTemplateName('');
    setTemplateUrl('');
    setTemplateErrors({});
  };

  const handleReject = () => {
    if (!selectedCertificate) {
      return;
    }

    if (!user) {
      setActionFeedback({ type: 'error', message: 'You must be logged in as an admin to reject certificates.' });
      return;
    }

    if (!rejectionReason.trim()) {
      setReasonError('Please provide a reason for rejection.');
      return;
    }

    rejectCertificate(selectedCertificate.id, rejectionReason, {
      id: user.id,
      name: `${user.firstName} ${user.lastName}`,
    });

    setActionFeedback({
      type: 'success',
      message: `Rejected certificate "${selectedCertificate.title}".`,
    });

    handleCloseRejectDialog();
  };

  useEffect(() => {
    if (!actionFeedback) return;
    const timer = window.setTimeout(() => setActionFeedback(null), 4000);
    return () => window.clearTimeout(timer);
  }, [actionFeedback]);

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
          Admin Dashboard
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Welcome back! Here's what's happening in your school today.
        </Typography>
      </Box>

      {/* Stats Cards */}
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, mb: 4 }}>
        {statsCards.map((card, index) => (
          <Box key={index} sx={{ flex: '1 1 250px', minWidth: 0 }}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Avatar
                    sx={{
                      bgcolor: card.color,
                      width: 48,
                      height: 48,
                      mr: 2,
                    }}
                  >
                    {card.icon}
                  </Avatar>
                  <Box sx={{ flexGrow: 1 }}>
                    <Typography variant="h4" component="div" fontWeight="bold">
                      {card.value}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {card.title}
                    </Typography>
                  </Box>
                  <IconButton size="small">
                    <MoreVert />
                  </IconButton>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  {card.changeType === 'increase' ? (
                    <TrendingUp sx={{ color: 'success.main', mr: 1, fontSize: 16 }} />
                  ) : (
                    <TrendingDown sx={{ color: 'error.main', mr: 1, fontSize: 16 }} />
                  )}
                  <Typography
                    variant="caption"
                    color={card.changeType === 'increase' ? 'success.main' : 'error.main'}
                    sx={{ fontWeight: 600 }}
                  >
                    {card.change} from last month
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Box>
        ))}
      </Box>

      {/* Charts Section */}
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, mb: 4 }}>
        {/* Attendance Chart */}
        <Box sx={{ flex: '1 1 600px', minWidth: 0 }}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h6" fontWeight="bold">
                  Attendance Trends
                </Typography>
                <Button variant="outlined" size="small">
                  View Details
                </Button>
              </Box>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={attendanceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line
                    type="monotone"
                    dataKey="present"
                    stroke="#3b82f6"
                    strokeWidth={3}
                    name="Present"
                  />
                  <Line
                    type="monotone"
                    dataKey="absent"
                    stroke="#ef4444"
                    strokeWidth={3}
                    name="Absent"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Box>

        {/* Grade Distribution */}
        <Box sx={{ flex: '1 1 300px', minWidth: 0 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                Grade Distribution
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={gradeDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {gradeDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <Box sx={{ mt: 2 }}>
                {gradeDistribution.map((grade) => (
                  <Box
                    key={grade.name}
                    sx={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      mb: 1,
                    }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Box
                        sx={{
                          width: 12,
                          height: 12,
                          borderRadius: '50%',
                          bgcolor: grade.color,
                          mr: 1,
                        }}
                      />
                      <Typography variant="body2">{grade.name}</Typography>
                    </Box>
                    <Typography variant="body2" fontWeight="bold">
                      {grade.value}%
                    </Typography>
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Box>
      </Box>

      {/* Fee Collection Chart */}
      <Box sx={{ mb: 4 }}>
        <Card>
          <CardContent>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Typography variant="h6" fontWeight="bold">
                Fee Collection Overview
              </Typography>
              <Button variant="outlined" size="small" startIcon={<Add />}>
                Add Payment
              </Button>
            </Box>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={feeCollectionData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="collected" fill="#10b981" name="Collected" />
                <Bar dataKey="pending" fill="#3B82F6" name="Pending" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </Box>

      {/* Certificate Approvals */}
      <Box sx={{ mb: 4 }}>
        <Card>
          <CardContent>
            <Box
              sx={{
                display: 'flex',
                flexDirection: { xs: 'column', md: 'row' },
                alignItems: { xs: 'flex-start', md: 'center' },
                justifyContent: 'space-between',
                gap: 2,
                mb: 3,
              }}
            >
              <Box>
                <Typography variant="h6" fontWeight="bold">
                  Certificate Approvals
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Review certificates allocated by teachers before they are delivered to students.
                </Typography>
              </Box>
              <Stack direction="row" spacing={1}>
                <Chip label={`${pendingCertificates.length} Pending`} color="warning" />
                <Chip label={`${approvedCertificates.length} Approved`} color="success" variant="outlined" />
              </Stack>
            </Box>
            <Divider sx={{ mb: 2 }} />
            {actionFeedback && (
              <Alert severity={actionFeedback.type} sx={{ mb: 2 }}>
                {actionFeedback.message}
              </Alert>
            )}
            {pendingCertificates.length === 0 ? (
              <Alert severity="info">No certificates awaiting approval right now.</Alert>
            ) : (
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Student</TableCell>
                      <TableCell>Certificate</TableCell>
                        <TableCell>Submitted By</TableCell>
                      <TableCell>Submitted On</TableCell>
                      <TableCell>Template</TableCell>
                      <TableCell align="right">Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {pendingCertificates.map((certificate) => (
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
                        <TableCell>
                          <Typography variant="subtitle2">{certificate.issuedByName}</Typography>
                          <Typography variant="caption" color="text.secondary">
                            Teacher ID: {certificate.issuedBy}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2">{formatDate(certificate.issuedOn)}</Typography>
                        </TableCell>
                        <TableCell>
                          {certificate.templateName ? (
                            <Stack spacing={0.5}>
                              <Typography variant="subtitle2">{certificate.templateName}</Typography>
                              {certificate.templateUrl && (
                                <Typography variant="caption" color="text.secondary">
                                  {certificate.templateUrl}
                                </Typography>
                              )}
                            </Stack>
                          ) : (
                            <Typography variant="caption" color="text.secondary">
                              Not uploaded
                            </Typography>
                          )}
                        </TableCell>
                        <TableCell align="right">
                          <Stack direction="row" spacing={1} justifyContent="flex-end">
                            <Button
                              variant="contained"
                              size="small"
                              color="success"
                              onClick={() => openTemplateDialog(certificate)}
                            >
                              Approve
                            </Button>
                            <Button
                              variant="outlined"
                              size="small"
                              color="error"
                              onClick={() => handleOpenRejectDialog(certificate)}
                            >
                              Reject
                            </Button>
                          </Stack>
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

      {/* Recent Activities */}
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
        <Box sx={{ flex: '1 1 400px', minWidth: 0 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                Recent Activities
              </Typography>
              <Box sx={{ maxHeight: 400, overflow: 'auto' }}>
                {recentActivities.map((activity) => (
                  <Box
                    key={activity.id}
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      py: 2,
                      borderBottom: '1px solid',
                      borderColor: 'divider',
                      '&:last-child': { borderBottom: 'none' },
                    }}
                  >
                    <Avatar
                      sx={{
                        bgcolor: 'primary.main',
                        width: 40,
                        height: 40,
                        mr: 2,
                      }}
                    >
                      {activity.type.charAt(0)}
                    </Avatar>
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography variant="subtitle2" fontWeight="bold">
                        {activity.type}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {activity.description}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {activity.timestamp}
                      </Typography>
                    </Box>
                    <Chip
                      label={activity.status}
                      size="small"
                      color="success"
                      variant="outlined"
                    />
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Box>

        {/* Quick Actions */}
        <Box sx={{ flex: '1 1 400px', minWidth: 0 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                Quick Actions
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
                <Box sx={{ flex: '1 1 150px', minWidth: 0 }}>
                  <Button
                    variant="outlined"
                    fullWidth
                    startIcon={<Add />}
                    sx={{
                      py: 2,
                      backgroundColor: '#fff !important',
                      color: '#1B263B !important',
                      borderColor: '#1B263B !important',
                      fontWeight: 700,
                      fontSize: '1.1rem',
                      borderRadius: 16,
                      boxShadow: '0 2px 8px rgba(27,38,59,0.08)',
                      transition: 'background 0.2s, color 0.2s, box-shadow 0.2s',
                      '& .MuiButton-startIcon': {
                        color: '#1B263B !important',
                      },
                      '&:hover': {
                        backgroundColor: '#e3f0ff !important',
                        color: '#1B263B !important',
                        borderColor: '#3A86FF !important',
                        boxShadow: '0 4px 16px rgba(58,134,255,0.10)',
                      },
                    }}
                  >
                    Add Student
                  </Button>
                </Box>
                <Box sx={{ flex: '1 1 150px', minWidth: 0 }}>
                  <Button
                    variant="outlined"
                    fullWidth
                    startIcon={<School />}
                    sx={{ py: 2 }}
                  >
                    Create Class
                  </Button>
                </Box>
                <Box sx={{ flex: '1 1 150px', minWidth: 0 }}>
                  <Button
                    variant="outlined"
                    fullWidth
                    startIcon={<Assessment />}
                    sx={{ py: 2 }}
                  >
                    Schedule Exam
                  </Button>
                </Box>
                <Box sx={{ flex: '1 1 150px', minWidth: 0 }}>
                  <Button
                    variant="outlined"
                    fullWidth
                    startIcon={<Payment />}
                    sx={{ py: 2 }}
                  >
                    Fee Structure
                  </Button>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Box>
      </Box>

      <Dialog open={templateDialogOpen} onClose={handleCloseTemplateDialog} maxWidth="sm" fullWidth>
        <DialogTitle>Approve Certificate & Upload Template</DialogTitle>
        <DialogContent dividers>
          {templateCertificate && (
            <Box sx={{ mb: 3 }}>
              <Typography variant="subtitle1" fontWeight={600}>
                {templateCertificate.title}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Student: {templateCertificate.studentName}
              </Typography>
            </Box>
          )}
          <Stack spacing={2}>
            <TextField
              label="Template Name"
              value={templateName}
              onChange={(event) => {
                setTemplateName(event.target.value);
                if (templateErrors.templateName) {
                  setTemplateErrors((prev) => ({ ...prev, templateName: undefined }));
                }
              }}
              required
              error={Boolean(templateErrors.templateName)}
              helperText={templateErrors.templateName || 'Example: Excellence Certificate Template'}
              fullWidth
            />
            <TextField
              label="Template URL"
              value={templateUrl}
              onChange={(event) => {
                setTemplateUrl(event.target.value);
                if (templateErrors.templateUrl) {
                  setTemplateErrors((prev) => ({ ...prev, templateUrl: undefined }));
                }
              }}
              required
              error={Boolean(templateErrors.templateUrl)}
              helperText={templateErrors.templateUrl || 'Provide a shareable link to the uploaded certificate (PDF or image).'}
              fullWidth
            />
            <Alert severity="info">
              Upload the certificate file to your preferred storage (Google Drive, SharePoint, etc.) and paste the public link above.
              Students will be able to preview and download the exact template you attach here.
            </Alert>
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseTemplateDialog}>Cancel</Button>
          <Button variant="contained" onClick={handleConfirmApprove}>
            Approve & Attach
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={rejectDialogOpen} onClose={handleCloseRejectDialog} maxWidth="sm" fullWidth>
        <DialogTitle>Reject Certificate Request</DialogTitle>
        <DialogContent>
          {selectedCertificate && (
            <Box sx={{ mb: 2 }}>
              <Typography variant="subtitle1" fontWeight={600}>
                {selectedCertificate.title}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Allocated to {selectedCertificate.studentName} by {selectedCertificate.issuedByName}
              </Typography>
            </Box>
          )}
          <TextField
            label="Reason for rejection"
            value={rejectionReason}
            onChange={(event) => {
              setRejectionReason(event.target.value);
              if (event.target.value.trim()) {
                setReasonError('');
              }
            }}
            multiline
            minRows={3}
            fullWidth
            autoFocus
            error={Boolean(reasonError)}
            helperText={reasonError || 'Provide guidance for the teacher.'}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseRejectDialog}>Cancel</Button>
          <Button variant="contained" color="error" onClick={handleReject}>
            Reject Certificate
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default AdminDashboard; 