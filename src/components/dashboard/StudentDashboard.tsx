import React, { useMemo, useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Avatar,
  Button,
  Chip,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  LinearProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Alert,
  Stack,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Link,
} from '@mui/material';
import { alpha } from '@mui/material/styles';
import {
  Assignment,
  Schedule,
  Assessment,
  Book,
  Grade,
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
} from 'recharts';
import { useNavigate } from 'react-router-dom';
import { useCertificates } from '../../contexts/CertificateContext';
import { useAuth } from '../../contexts/AuthContext';
import AnnouncementsCard from '../common/AnnouncementsCard';
import { CertificateStatus, type Certificate } from '../../types';
import { formatDate } from '../../utils/format';
import { BRAND } from '../../config/brandColors';

const StudentDashboard: React.FC = () => {
  const { certificates } = useCertificates();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null);

  // Mock data
  const currentGrades = [
    { subject: 'Mathematics', grade: 'A+', percentage: 95, color: BRAND.green },
    { subject: 'Physics', grade: 'A', percentage: 88, color: BRAND.blue },
    { subject: 'Chemistry', grade: 'B+', percentage: 82, color: BRAND.navy },
    { subject: 'English', grade: 'A-', percentage: 87, color: BRAND.gold },
    { subject: 'History', grade: 'A', percentage: 89, color: BRAND.grey },
  ];

  const attendanceData = [
    { month: 'Feb', present: 20, absent: 3, late: 2 },
    { month: 'Mar', present: 23, absent: 1, late: 1 },
    { month: 'Apr', present: 21, absent: 2, late: 2 },
    { month: 'May', present: 22, absent: 1, late: 2 },
    { month: 'Jun', present: 23, absent: 1, late: 1 },
    { month: 'Jul', present: 24, absent: 0, late: 1 },
  ];

  const upcomingAssignments = [
    {
      id: '1',
      title: 'Algebra Quiz',
      subject: 'Mathematics',
      dueDate: 'Tomorrow',
      status: 'pending',
    },
    {
      id: '2',
      title: 'Physics Lab Report',
      subject: 'Physics',
      dueDate: 'Next Week',
      status: 'in-progress',
    },
    {
      id: '3',
      title: 'Chemistry Project',
      subject: 'Chemistry',
      dueDate: '2 weeks',
      status: 'not-started',
    },
  ];

  const todaySchedule = [
    { time: '8:00 AM', subject: 'Mathematics', teacher: 'Ms. Priya Sharma', room: '101' },
    { time: '9:00 AM', subject: 'Physics', teacher: 'Mr. Rahul Deshpande', room: '205' },
    { time: '10:00 AM', subject: 'Chemistry', teacher: 'Dr. Anil Mehta', room: 'Lab 3' },
    { time: '11:00 AM', subject: 'English', teacher: 'Ms. Meera Krishnan', room: '102' },
  ];

  const quickStats = [
    {
      title: 'Current GPA',
      value: '3.8',
      icon: <Grade />,
      color: BRAND.green,
    },
    {
      title: 'Attendance',
      value: '94.2%',
      icon: <Assessment />,
      color: BRAND.blue,
    },
    {
      title: 'Pending Assignments',
      value: '3',
      icon: <Assignment />,
      color: BRAND.amber,
    },
    {
      title: 'Classes Today',
      value: '4',
      icon: <Schedule />,
      color: BRAND.navy,
    },
  ];

  const attendanceSummary = [
    { status: 'Present', count: 132, color: BRAND.green },
    { status: 'Absent', count: 9, color: BRAND.red },
    { status: 'Late', count: 9, color: BRAND.amber },
  ];

  const studentCertificates = useMemo(() => {
    if (!user) return [];

    return certificates.filter((certificate) => {
      if (certificate.status !== CertificateStatus.APPROVED) {
        return false;
      }
      const matchesId = certificate.studentId === user.id;
      const matchesEmail =
        certificate.studentEmail &&
        user.email &&
        certificate.studentEmail.toLowerCase() === user.email.toLowerCase();

      return matchesId || matchesEmail;
    });
  }, [certificates, user]);

  const handleViewCertificate = (certificate: Certificate) => {
    if (!certificate.templateUrl) {
      return;
    }
    setSelectedCertificate(certificate);
    setViewDialogOpen(true);
  };

  const handleCloseViewDialog = () => {
    setViewDialogOpen(false);
    setSelectedCertificate(null);
  };

  const handleDownloadTemplate = (certificate: Certificate) => {
    if (!certificate.templateUrl) {
      return;
    }
    window.open(certificate.templateUrl, '_blank', 'noopener');
  };

  return (
    <Box sx={{ p: { xs: 2, sm: 3 } }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
          Student Dashboard
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Welcome back! Here's your academic overview for today.
        </Typography>
      </Box>

      {/* Quick Stats */}
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2.5, mb: 3 }}>
        {quickStats.map((stat, index) => (
          <Box key={index} sx={{ flex: '1 1 220px', minWidth: 0 }}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Box
                    sx={{
                      width: 44,
                      height: 44,
                      borderRadius: 2.5,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      bgcolor: alpha(stat.color, 0.12),
                      color: stat.color,
                    }}
                  >
                    {stat.icon}
                  </Box>
                  <Box sx={{ minWidth: 0 }}>
                    <Typography variant="h4" component="div">
                      {stat.value}
                    </Typography>
                    <Typography variant="body2">{stat.title}</Typography>
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Box>
        ))}
      </Box>

      {/* Current Grades */}
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, mb: 4 }}>
        <Box sx={{ flex: '1 1 600px', minWidth: 0 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                Current Grades
              </Typography>
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Subject</TableCell>
                      <TableCell>Grade</TableCell>
                      <TableCell>Percentage</TableCell>
                      <TableCell>Progress</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {currentGrades.map((grade) => (
                      <TableRow key={grade.subject}>
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <Avatar
                              sx={{
                                bgcolor: grade.color,
                                width: 32,
                                height: 32,
                                mr: 2,
                                fontSize: '0.75rem',
                              }}
                            >
                              {grade.subject.charAt(0)}
                            </Avatar>
                            <Typography variant="body2" fontWeight="bold">
                              {grade.subject}
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell>
                          <Chip
                            label={grade.grade}
                            size="small"
                            sx={{
                              bgcolor: grade.color,
                              color: 'white',
                              fontWeight: 'bold',
                            }}
                          />
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2" fontWeight="bold">
                            {grade.percentage}%
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center' }}>
                            <Box sx={{ width: '100%', mr: 1 }}>
                              <LinearProgress
                                variant="determinate"
                                value={grade.percentage}
                                sx={{
                                  height: 8,
                                  borderRadius: 4,
                                  bgcolor: 'grey.200',
                                  '& .MuiLinearProgress-bar': {
                                    bgcolor: grade.color,
                                  },
                                }}
                              />
                            </Box>
                            <Box sx={{ minWidth: 35 }}>
                              <Typography variant="body2" color="text.secondary">
                                {grade.percentage}%
                              </Typography>
                            </Box>
                          </Box>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </CardContent>
          </Card>
        </Box>

        {/* Attendance Summary */}
        <Box sx={{ flex: '1 1 300px', minWidth: 0 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                Attendance Summary
              </Typography>
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie
                    data={attendanceSummary}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="count"
                  >
                    {attendanceSummary.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <Box sx={{ mt: 2 }}>
                {attendanceSummary.map((item) => (
                  <Box
                    key={item.status}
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
                          bgcolor: item.color,
                          mr: 1,
                        }}
                      />
                      <Typography variant="body2">{item.status}</Typography>
                    </Box>
                    <Typography variant="body2" fontWeight="bold">
                      {item.count}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Box>
      </Box>

      {/* Attendance Chart */}
      <Box sx={{ mb: 4 }}>
        <Card>
          <CardContent>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Attendance Trends
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={attendanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="present"
                  stroke={BRAND.green}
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
                <Line
                  type="monotone"
                  dataKey="late"
                  stroke={BRAND.amber}
                  strokeWidth={3}
                  name="Late"
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </Box>

      {/* Certificates */}
      <Box sx={{ mb: 4 }}>
        <Card>
          <CardContent>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Your Certificates
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Certificates approved by administrators are available for download and verification.
            </Typography>
            {studentCertificates.length === 0 ? (
              <Alert severity="info">No certificates have been published to your account yet.</Alert>
            ) : (
              <TableContainer>
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Certificate</TableCell>
                      <TableCell>Issued By</TableCell>
                      <TableCell>Issued On</TableCell>
                      <TableCell align="right">Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {studentCertificates.map((certificate) => {
                      const hasTemplate = Boolean(certificate.templateUrl);

                      return (
                        <TableRow key={certificate.id} hover>
                          <TableCell>
                            <Typography variant="subtitle2" fontWeight={600}>
                              {certificate.title}
                            </Typography>
                            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                              {certificate.description}
                            </Typography>
                            {certificate.templateName && (
                              <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 0.5 }}>
                                Template: {certificate.templateName}
                              </Typography>
                            )}
                          </TableCell>
                          <TableCell>
                            <Typography variant="subtitle2">{certificate.issuedByName}</Typography>
                            <Typography variant="caption" color="text.secondary">
                              Teacher ID: {certificate.issuedBy}
                            </Typography>
                          </TableCell>
                          <TableCell>
                            <Typography variant="body2">
                              {formatDate(certificate.approvedOn || certificate.issuedOn)}
                            </Typography>
                          </TableCell>
                          <TableCell align="right">
                            <Stack direction="row" spacing={1} justifyContent="flex-end">
                              <Button
                                variant="outlined"
                                size="small"
                                disabled={!hasTemplate}
                                onClick={() => handleViewCertificate(certificate)}
                              >
                                View
                              </Button>
                              <Button
                                variant="contained"
                                size="small"
                                color="primary"
                                disabled={!hasTemplate}
                                onClick={() => handleDownloadTemplate(certificate)}
                              >
                                Download
                              </Button>
                            </Stack>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </TableContainer>
            )}
          </CardContent>
        </Card>
      </Box>

      <Dialog open={viewDialogOpen} onClose={handleCloseViewDialog} maxWidth="md" fullWidth>
        <DialogTitle>{selectedCertificate?.title ?? 'Certificate Preview'}</DialogTitle>
        <DialogContent dividers>
          {selectedCertificate?.templateUrl ? (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {selectedCertificate.templateName && (
                <Typography variant="subtitle1" fontWeight={600}>
                  {selectedCertificate.templateName}
                </Typography>
              )}
              <Typography variant="body2" color="text.secondary">
                The certificate template was provided by the school administrator. Use the download button to obtain an official copy.
              </Typography>
              <Box
                component="iframe"
                src={selectedCertificate.templateUrl}
                title="Certificate preview"
                sx={{
                  width: '100%',
                  minHeight: 360,
                  border: '1px solid',
                  borderColor: 'divider',
                  borderRadius: 1,
                }}
              />
              <Typography variant="body2">
                If the preview does not load,{' '}
                <Link href={selectedCertificate.templateUrl} target="_blank" rel="noopener">
                  open the template in a new tab
                </Link>
                .
              </Typography>
            </Box>
          ) : (
            <Alert severity="info">
              This certificate does not have a template attached yet. Please contact your school administrator.
            </Alert>
          )}
        </DialogContent>
        <DialogActions>
          {selectedCertificate?.templateUrl && (
            <Button onClick={() => handleDownloadTemplate(selectedCertificate)} variant="contained">
              Download
            </Button>
          )}
          <Button onClick={handleCloseViewDialog}>Close</Button>
        </DialogActions>
      </Dialog>

      {/* Today's Schedule and Upcoming Assignments */}
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
        <Box sx={{ flex: '1 1 400px', minWidth: 0 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                Today's Schedule
              </Typography>
              <List>
                {todaySchedule.map((classItem, index) => (
                  <ListItem key={index} sx={{ px: 0 }}>
                    <ListItemAvatar>
                      <Avatar sx={{ bgcolor: 'primary.main' }}>
                        <Book />
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={classItem.subject}
                      secondary={`${classItem.time} • ${classItem.teacher} • Room ${classItem.room}`}
                    />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Box>

        <Box sx={{ flex: '1 1 400px', minWidth: 0 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                Upcoming Assignments
              </Typography>
              <List>
                {upcomingAssignments.map((assignment) => (
                  <ListItem key={assignment.id} sx={{ px: 0 }}>
                    <ListItemAvatar>
                      <Avatar
                        sx={{
                          bgcolor:
                            assignment.status === 'pending' ? 'warning.main' :
                            assignment.status === 'in-progress' ? 'info.main' : 'grey.500',
                        }}
                      >
                        <Assignment />
                      </Avatar>
                    </ListItemAvatar>
                    <ListItemText
                      primary={assignment.title}
                      secondary={`${assignment.subject} • Due: ${assignment.dueDate}`}
                    />
                    <Chip
                      label={assignment.status}
                      size="small"
                      color={
                        assignment.status === 'pending' ? 'warning' :
                        assignment.status === 'in-progress' ? 'info' : 'default'
                      }
                      variant="outlined"
                    />
                  </ListItem>
                ))}
              </List>
              <Button variant="outlined" fullWidth sx={{ mt: 2 }} onClick={() => navigate('/assignments')}>
                View All Assignments
              </Button>
            </CardContent>
          </Card>
        </Box>
      </Box>

      <Button
        variant="outlined"
        fullWidth
        startIcon={<Assessment />}
        onClick={() => navigate('/grades')}
        sx={{
          py: 2,
          backgroundColor: '#fff',
          color: 'primary.main',
          borderColor: 'primary.main',
          fontWeight: 600,
          boxShadow: '0 2px 8px rgba(27,38,59,0.06)',
          '&:hover': {
            backgroundColor: '#e3f0ff',
            borderColor: 'primary.dark',
          },
        }}
      >
        View My Grades
      </Button>

      <Box sx={{ mt: 3 }}>
        <AnnouncementsCard />
      </Box>
    </Box>
  );
};

export default StudentDashboard; 