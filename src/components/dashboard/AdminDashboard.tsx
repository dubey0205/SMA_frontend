import React, { useEffect, useMemo, useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Avatar,
  Chip,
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
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
import {
  People,
  School,
  Assessment,
  Payment,
  TrendingUp,
  TrendingDown,
  Add,
  FilterAltOutlined,
  Tune,
} from '@mui/icons-material';
import { alpha } from '@mui/material/styles';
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
import { useNavigate } from 'react-router-dom';
import { useCertificates } from '../../contexts/CertificateContext';
import { useAuth } from '../../contexts/AuthContext';
import { useQuickActions } from '../../contexts/QuickActionsContext';
import { getQuickActionIcon } from '../../config/quickActions';
import QuickActionsManager from '../common/QuickActionsManager';
import { CertificateStatus } from '../../types';
import type { Certificate } from '../../types';
import { BRAND } from '../../config/brandColors';
import { SCHOOL_STATS } from '../../config/demoSchool';
import { formatINR } from '../../utils/format';

const AdminDashboard: React.FC = () => {
  const { certificates, approveCertificate, rejectCertificate } = useCertificates();
  const { user } = useAuth();
  const { actions: quickActions } = useQuickActions();
  const navigate = useNavigate();
  const [quickActionsManagerOpen, setQuickActionsManagerOpen] = useState(false);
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

  // ----- Global dashboard filters (top-right) -----
  const classOptions = ['All Classes', 'Grade 6', 'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'];
  const sectionOptions = ['All Sections', 'A', 'B', 'C', 'D'];
  const teacherOptions = ['All Teachers', 'Priya Sharma', 'Rahul Deshpande', 'Meera Krishnan', 'Arjun Reddy', 'Sneha Kulkarni'];
  const periodOptions = [
    { value: 'monthly', label: 'Monthly' },
    { value: 'quarterly', label: 'Quarterly' },
    { value: 'half-yearly', label: 'Half-Yearly' },
    { value: 'annual', label: 'Annual' },
  ];

  const [filterClass, setFilterClass] = useState('All Classes');
  const [filterSection, setFilterSection] = useState('All Sections');
  const [filterTeacher, setFilterTeacher] = useState('All Teachers');
  const [filterPeriod, setFilterPeriod] = useState('monthly');

  // Mock data derived from the active filters (academic reporting periods only).
  const { attendanceData, feeCollectionData, gradeDistribution, statsCards } = useMemo(() => {
    const periodLabels: Record<string, string[]> = {
      monthly: ['Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
      quarterly: ['Q1', 'Q2', 'Q3', 'Q4'],
      'half-yearly': ['H1', 'H2'],
      annual: ['2022-23', '2023-24', '2024-25'],
    };

    // Cohort size implied by the active filters.
    let students = SCHOOL_STATS.students;
    if (filterClass !== 'All Classes') students = 168;
    if (filterClass !== 'All Classes' && filterSection !== 'All Sections') students = 38;
    if (filterTeacher !== 'All Teachers') students = 124;
    const teachers = filterTeacher !== 'All Teachers' ? 1 : SCHOOL_STATS.teachers;

    // Deterministic per-filter variation so analytics visibly respond.
    const seed = filterClass.length + filterSection.length * 2 + filterTeacher.length;
    const labels = periodLabels[filterPeriod];

    const attendance = labels.map((label, i) => {
      const present = Math.max(80, Math.min(99, 90 + ((seed + i * 3) % 9)));
      return { month: label, present, absent: 100 - present };
    });

    const perLabelFee = Math.round((students * 1800) / labels.length);
    const fee = labels.map((label, i) => {
      const collected = perLabelFee + ((seed + i) % 5) * 1000;
      const pending = Math.max(0, Math.round(collected * (0.04 + ((i + seed) % 3) * 0.02)));
      return { month: label, collected, pending };
    });

    const avgAttendance = (attendance.reduce((s, d) => s + d.present, 0) / attendance.length).toFixed(1);
    const totalCollected = fee.reduce((s, d) => s + d.collected, 0);

    const grades = [
      { name: 'A+', value: Math.round(students * 0.25), color: BRAND.green },
      { name: 'A', value: Math.round(students * 0.35), color: BRAND.navy },
      { name: 'B+', value: Math.round(students * 0.20), color: BRAND.blue },
      { name: 'B', value: Math.round(students * 0.15), color: BRAND.gold },
      { name: 'C', value: Math.round(students * 0.05), color: BRAND.grey },
    ];

    const cards = [
      { title: 'Total Students', value: students.toLocaleString(), change: '+2.4% vs last term', changeType: 'increase', icon: <People />, color: BRAND.navy },
      { title: filterTeacher !== 'All Teachers' ? 'Selected Teacher' : 'Total Teachers', value: teachers.toLocaleString(), change: '-1.2% vs last term', changeType: 'decrease', icon: <School />, color: BRAND.blue },
      { title: 'Attendance Rate', value: `${avgAttendance}%`, change: '+0.8% vs last month', changeType: 'increase', icon: <Assessment />, color: BRAND.gold },
      { title: 'Fee Collection', value: formatINR(totalCollected), change: '-3.1% vs last month', changeType: 'decrease', icon: <Payment />, color: BRAND.grey },
    ];

    return { attendanceData: attendance, feeCollectionData: fee, gradeDistribution: grades, statsCards: cards };
  }, [filterClass, filterSection, filterTeacher, filterPeriod]);

  const recentActivities = [
    {
      id: '1',
      type: 'New Student',
      description: 'Vivaan Reddy enrolled in Grade 10',
      timestamp: '2 hours ago',
      status: 'completed',
    },
    {
      id: '2',
      type: 'Fee Payment',
      description: 'Payment received from Ishaan Gupta',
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
    <Box sx={{ p: { xs: 2, sm: 3 } }}>
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', lg: 'row' },
          justifyContent: 'space-between',
          alignItems: { xs: 'stretch', lg: 'flex-start' },
          gap: 2,
          mb: 4,
        }}
      >
        <Box>
          <Typography variant="h4" component="h1" gutterBottom>
            Admin Dashboard
          </Typography>
          <Typography variant="body1">
            Welcome back! Here's what's happening in your school today.
          </Typography>
        </Box>

        {/* Global filters */}
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(4, auto)' },
            gap: 1.5,
            alignItems: 'center',
          }}
        >
          <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', color: 'text.secondary', gap: 0.5 }}>
            <FilterAltOutlined fontSize="small" />
            <Typography variant="caption" sx={{ fontWeight: 600 }}>Filters</Typography>
          </Box>
          <FormControl size="small" sx={{ minWidth: 130 }}>
            <InputLabel>Class</InputLabel>
            <Select label="Class" value={filterClass} onChange={(e) => setFilterClass(e.target.value)}>
              {classOptions.map((o) => <MenuItem key={o} value={o}>{o}</MenuItem>)}
            </Select>
          </FormControl>
          <FormControl size="small" sx={{ minWidth: 120 }}>
            <InputLabel>Section</InputLabel>
            <Select label="Section" value={filterSection} onChange={(e) => setFilterSection(e.target.value)}>
              {sectionOptions.map((o) => <MenuItem key={o} value={o}>{o}</MenuItem>)}
            </Select>
          </FormControl>
          <FormControl size="small" sx={{ minWidth: 150 }}>
            <InputLabel>Teacher</InputLabel>
            <Select label="Teacher" value={filterTeacher} onChange={(e) => setFilterTeacher(e.target.value)}>
              {teacherOptions.map((o) => <MenuItem key={o} value={o}>{o}</MenuItem>)}
            </Select>
          </FormControl>
          <FormControl size="small" sx={{ minWidth: 130 }}>
            <InputLabel>Period</InputLabel>
            <Select label="Period" value={filterPeriod} onChange={(e) => setFilterPeriod(e.target.value)}>
              {periodOptions.map((o) => <MenuItem key={o.value} value={o.value}>{o.label}</MenuItem>)}
            </Select>
          </FormControl>
        </Box>
      </Box>

      {/* Stats Cards */}
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2.5, mb: 3 }}>
        {statsCards.map((card, index) => (
          <Box key={index} sx={{ flex: '1 1 220px', minWidth: 0 }}>
            <Card sx={{ height: '100%' }}>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                  <Box
                    sx={{
                      width: 44,
                      height: 44,
                      borderRadius: 2.5,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      bgcolor: alpha(card.color, 0.12),
                      color: card.color,
                    }}
                  >
                    {card.icon}
                  </Box>
                  <Box
                    sx={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 0.5,
                      px: 1,
                      py: 0.25,
                      borderRadius: 1.5,
                      bgcolor: card.changeType === 'increase' ? alpha(BRAND.green, 0.1) : alpha(BRAND.red, 0.1),
                      color: card.changeType === 'increase' ? 'success.main' : 'error.main',
                    }}
                  >
                    {card.changeType === 'increase' ? (
                      <TrendingUp sx={{ fontSize: 15 }} />
                    ) : (
                      <TrendingDown sx={{ fontSize: 15 }} />
                    )}
                    <Typography variant="caption" sx={{ fontWeight: 700, color: 'inherit' }}>
                      {card.change}
                    </Typography>
                  </Box>
                </Box>
                <Typography variant="h4" component="div" sx={{ mb: 0.25 }}>
                  {card.value}
                </Typography>
                <Typography variant="body2">{card.title}</Typography>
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
                <Button variant="outlined" size="small" onClick={() => navigate('/analytics')}>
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
                    stroke={BRAND.blue}
                    strokeWidth={3}
                    name="Present"
                  />
                  <Line
                    type="monotone"
                    dataKey="absent"
                    stroke={BRAND.red}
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
                {(() => {
                  const gradeTotal = gradeDistribution.reduce((sum, g) => sum + g.value, 0) || 1;
                  return gradeDistribution.map((grade) => (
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
                        {grade.value.toLocaleString()} ({Math.round((grade.value / gradeTotal) * 100)}%)
                      </Typography>
                    </Box>
                  ));
                })()}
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
              <Button variant="outlined" size="small" startIcon={<Add />} onClick={() => navigate('/fees')}>
                Add Payment
              </Button>
            </Box>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={feeCollectionData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="collected" fill={BRAND.green} name="Collected" />
                <Bar dataKey="pending" fill={BRAND.amber} name="Pending" />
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
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                <Typography variant="h6">
                  Quick Actions
                </Typography>
                <Button size="small" startIcon={<Tune />} onClick={() => setQuickActionsManagerOpen(true)}>
                  Customize
                </Button>
              </Box>
              {quickActions.length === 0 ? (
                <Box sx={{ textAlign: 'center', py: 3, color: 'text.secondary' }}>
                  <Typography variant="body2" sx={{ mb: 1 }}>No quick actions configured.</Typography>
                  <Button size="small" variant="outlined" startIcon={<Add />} onClick={() => setQuickActionsManagerOpen(true)}>
                    Add one
                  </Button>
                </Box>
              ) : (
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
                  {quickActions.map((action) => (
                    <Button
                      key={action.id}
                      variant="outlined"
                      startIcon={getQuickActionIcon(action.icon)}
                      onClick={() => navigate(action.route)}
                      sx={{ flex: '1 1 160px', justifyContent: 'flex-start', py: 1.5 }}
                    >
                      {action.label}
                    </Button>
                  ))}
                </Box>
              )}
            </CardContent>
          </Card>
        </Box>
      </Box>

      <QuickActionsManager open={quickActionsManagerOpen} onClose={() => setQuickActionsManagerOpen(false)} />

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