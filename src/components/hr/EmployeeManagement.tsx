import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Tabs,
  Tab,
  Button,
  IconButton,
  Chip,
  Avatar,
  Rating,
  Stack,
  Divider,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
import {
  Add,
  Edit,
  Delete,
  Visibility,
  PlayArrow,
  ReceiptLong,
  Upload,
  Person,
  School,
  Email,
  Phone,
  Badge,
} from '@mui/icons-material';
import type { SelectChangeEvent } from '@mui/material';
import { toast } from 'react-hot-toast';
import TabPanel from '../common/TabPanel';
import { BRAND } from '../../config/brandColors';
import { formatINR } from '../../utils/format';

const PRIMARY = BRAND.blue;
const GREEN = BRAND.green;

type EmployeeType = 'Teacher' | 'Staff';
type EmployeeStatus = 'Active' | 'Inactive';
type LeaveStatus = 'Approved' | 'Pending' | 'Rejected';

interface Employee {
  id: string;
  name: string;
  employeeId: string;
  designation: string;
  department: string;
  type: EmployeeType;
  email: string;
  phone: string;
  status: EmployeeStatus;
}

interface AttendanceRow {
  id: string;
  employee: string;
  present: number;
  absent: number;
  leaves: number;
}

interface PayrollRow {
  id: string;
  employee: string;
  basic: number;
  allowances: number;
  deductions: number;
}

interface LeaveRow {
  id: string;
  employee: string;
  type: string;
  from: string;
  to: string;
  days: number;
  status: LeaveStatus;
}

interface PerformanceRow {
  id: string;
  employee: string;
  period: string;
  rating: number;
  reviewer: string;
  notes: string;
}

interface DocumentRow {
  id: string;
  employee: string;
  document: string;
  type: string;
  uploadedOn: string;
}

const EmptyState: React.FC<{ message: string }> = ({ message }) => (
  <Box sx={{ textAlign: 'center', py: 6, color: 'text.secondary' }}>
    <Typography variant="body2">{message}</Typography>
  </Box>
);

const initialEmployees: Employee[] = [
  { id: '1', name: 'Priya Sharma', employeeId: 'EMP-001', designation: 'Senior Teacher', department: 'Academics', type: 'Teacher', email: 'priya.sharma@school.com', phone: '+91 98765 43210', status: 'Active' },
  { id: '2', name: 'Rahul Deshpande', employeeId: 'EMP-002', designation: 'Mathematics Teacher', department: 'Academics', type: 'Teacher', email: 'rahul.deshpande@school.com', phone: '+91 91234 56780', status: 'Active' },
  { id: '3', name: 'Meera Krishnan', employeeId: 'EMP-003', designation: 'Science Teacher', department: 'Academics', type: 'Teacher', email: 'meera.krishnan@school.com', phone: '+91 99887 76651', status: 'Active' },
  { id: '4', name: 'Arjun Reddy', employeeId: 'EMP-004', designation: 'Lab Assistant', department: 'Support Staff', type: 'Staff', email: 'arjun.reddy@school.com', phone: '+91 80012 34567', status: 'Active' },
  { id: '5', name: 'Kavita Nair', employeeId: 'EMP-005', designation: 'Administrative Officer', department: 'Administration', type: 'Staff', email: 'kavita.nair@school.com', phone: '+91 70654 32198', status: 'Active' },
  { id: '6', name: 'Imran Sheikh', employeeId: 'EMP-006', designation: 'Physical Ed. Teacher', department: 'Academics', type: 'Teacher', email: 'imran.sheikh@school.com', phone: '+91 98230 11456', status: 'Inactive' },
  { id: '7', name: 'Fatima Khan', employeeId: 'EMP-007', designation: 'Librarian', department: 'Support Staff', type: 'Staff', email: 'fatima.khan@school.com', phone: '+91 73900 88245', status: 'Active' },
  { id: '8', name: 'Suresh Rao', employeeId: 'EMP-008', designation: 'Maintenance Supervisor', department: 'Maintenance', type: 'Staff', email: 'suresh.rao@school.com', phone: '+91 96541 23789', status: 'Active' },
];

const attendanceData: AttendanceRow[] = [
  { id: '1', employee: 'Priya Sharma', present: 21, absent: 1, leaves: 0 },
  { id: '2', employee: 'Rahul Deshpande', present: 20, absent: 0, leaves: 2 },
  { id: '3', employee: 'Meera Krishnan', present: 19, absent: 2, leaves: 1 },
  { id: '4', employee: 'Arjun Reddy', present: 22, absent: 0, leaves: 0 },
  { id: '5', employee: 'Kavita Nair', present: 18, absent: 1, leaves: 3 },
  { id: '6', employee: 'Fatima Khan', present: 21, absent: 0, leaves: 1 },
];

const payrollData: PayrollRow[] = [
  { id: '1', employee: 'Priya Sharma', basic: 46000, allowances: 12000, deductions: 4600 },
  { id: '2', employee: 'Rahul Deshpande', basic: 41000, allowances: 10000, deductions: 4100 },
  { id: '3', employee: 'Meera Krishnan', basic: 41000, allowances: 10000, deductions: 4100 },
  { id: '4', employee: 'Arjun Reddy', basic: 32000, allowances: 8000, deductions: 3200 },
  { id: '5', employee: 'Kavita Nair', basic: 35000, allowances: 9000, deductions: 3500 },
  { id: '6', employee: 'Fatima Khan', basic: 30000, allowances: 7500, deductions: 3000 },
];

const initialLeaves: LeaveRow[] = [
  { id: '1', employee: 'Priya Sharma', type: 'Casual Leave', from: '2026-07-20', to: '2026-07-22', days: 3, status: 'Approved' },
  { id: '2', employee: 'Rahul Deshpande', type: 'Sick Leave', from: '2026-07-21', to: '2026-07-21', days: 1, status: 'Pending' },
  { id: '3', employee: 'Priya Sharma', type: 'Earned Leave', from: '2026-07-18', to: '2026-07-25', days: 7, status: 'Pending' },
  { id: '4', employee: 'Arjun Reddy', type: 'Casual Leave', from: '2026-07-15', to: '2026-07-16', days: 2, status: 'Rejected' },
  { id: '5', employee: 'Meera Krishnan', type: 'Sick Leave', from: '2026-07-19', to: '2026-07-19', days: 1, status: 'Pending' },
];

const performanceData: PerformanceRow[] = [
  { id: '1', employee: 'Priya Sharma', period: 'Term 1, 2026-27', rating: 4.5, reviewer: 'Meena Iyer', notes: 'Excellent classroom engagement and mentoring.' },
  { id: '2', employee: 'Rahul Deshpande', period: 'Term 1, 2026-27', rating: 4.0, reviewer: 'Meena Iyer', notes: 'Strong subject expertise; improve documentation.' },
  { id: '3', employee: 'Arjun Reddy', period: 'Term 1, 2026-27', rating: 3.5, reviewer: 'Priya Sharma', notes: 'Reliable support; encourage more initiative.' },
  { id: '4', employee: 'Fatima Khan', period: 'Term 1, 2026-27', rating: 4.2, reviewer: 'Meena Iyer', notes: 'Well-organized library operations.' },
];

const initialDocuments: DocumentRow[] = [
  { id: '1', employee: 'Priya Sharma', document: 'Offer Letter', type: 'Contract', uploadedOn: '2024-01-15' },
  { id: '2', employee: 'Rahul Deshpande', document: 'Teaching Certificate', type: 'Certification', uploadedOn: '2024-02-01' },
  { id: '3', employee: 'Priya Sharma', document: 'ID Proof', type: 'Identity', uploadedOn: '2024-03-10' },
  { id: '4', employee: 'Arjun Reddy', document: 'Resume', type: 'Personal', uploadedOn: '2024-04-22' },
];

const months = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const leaveStatusColor = (status: LeaveStatus) => {
  switch (status) {
    case 'Approved':
      return 'success';
    case 'Pending':
      return 'warning';
    case 'Rejected':
      return 'error';
    default:
      return 'default';
  }
};

interface EmployeeFormData {
  name: string;
  employeeId: string;
  designation: string;
  department: string;
  type: EmployeeType;
  email: string;
  phone: string;
  status: EmployeeStatus;
}

const emptyForm: EmployeeFormData = {
  name: '',
  employeeId: '',
  designation: '',
  department: '',
  type: 'Teacher',
  email: '',
  phone: '',
  status: 'Active',
};

const EmployeeManagement: React.FC = () => {
  const [tabValue, setTabValue] = useState(0);

  // Employees state
  const [employees, setEmployees] = useState<Employee[]>(initialEmployees);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<EmployeeFormData>(emptyForm);
  const [formErrors, setFormErrors] = useState<Partial<Record<keyof EmployeeFormData, string>>>({});
  const [viewEmployee, setViewEmployee] = useState<Employee | null>(null);

  // Attendance state
  const [attendanceMonth, setAttendanceMonth] = useState('June');

  // Leave state
  const [leaves, setLeaves] = useState<LeaveRow[]>(initialLeaves);

  // Documents state
  const [documents, setDocuments] = useState<DocumentRow[]>(initialDocuments);
  const [uploadOpen, setUploadOpen] = useState(false);
  const emptyUpload = { employee: '', document: '', type: 'General', fileName: '' };
  const [uploadForm, setUploadForm] = useState(emptyUpload);

  const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  // ---- Employee CRUD ----
  const openAddDialog = () => {
    setEditingId(null);
    setFormData(emptyForm);
    setFormErrors({});
    setDialogOpen(true);
  };

  const openEditDialog = (employee: Employee) => {
    setEditingId(employee.id);
    setFormData({
      name: employee.name,
      employeeId: employee.employeeId,
      designation: employee.designation,
      department: employee.department,
      type: employee.type,
      email: employee.email,
      phone: employee.phone,
      status: employee.status,
    });
    setFormErrors({});
    setDialogOpen(true);
  };

  const validateForm = (): boolean => {
    const errors: Partial<Record<keyof EmployeeFormData, string>> = {};
    if (!formData.name.trim()) errors.name = 'Name is required';
    if (!formData.employeeId.trim()) errors.employeeId = 'Employee ID is required';
    if (!formData.designation.trim()) errors.designation = 'Designation is required';
    if (!formData.department.trim()) errors.department = 'Department is required';
    if (!formData.email.trim()) errors.email = 'Email is required';
    if (!formData.phone.trim()) errors.phone = 'Contact is required';
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSaveEmployee = () => {
    if (!validateForm()) {
      toast.error('Please fill in all required fields');
      return;
    }
    if (editingId) {
      setEmployees((prev) =>
        prev.map((e) => (e.id === editingId ? { ...e, ...formData } : e))
      );
      toast.success('Employee updated successfully');
    } else {
      const newEmployee: Employee = { id: Date.now().toString(), ...formData };
      setEmployees((prev) => [...prev, newEmployee]);
      toast.success('Employee added successfully');
    }
    setDialogOpen(false);
  };

  const handleDeleteEmployee = (id: string) => {
    setEmployees((prev) => prev.filter((e) => e.id !== id));
    toast.success('Employee deleted successfully');
  };

  // ---- Leave actions ----
  const handleLeaveAction = (id: string, status: LeaveStatus) => {
    setLeaves((prev) => prev.map((l) => (l.id === id ? { ...l, status } : l)));
    toast.success(`Leave request ${status.toLowerCase()}`);
  };

  // ---- Payroll actions ----
  const handleRunPayroll = () => {
    toast.success('Payroll run initiated for all employees');
  };

  const handleGeneratePayslip = (employee: string) => {
    toast.success(`Payslip generated for ${employee}`);
  };

  // ---- Documents ----
  const handleOpenUpload = () => {
    setUploadForm(emptyUpload);
    setUploadOpen(true);
  };

  const handleUploadFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    // Prefill the document title from the file name if the user hasn't typed one.
    setUploadForm((prev) => ({
      ...prev,
      fileName: file.name,
      document: prev.document || file.name.replace(/\.[^.]+$/, ''),
    }));
  };

  const handleUploadSubmit = () => {
    if (!uploadForm.employee || !uploadForm.document.trim() || !uploadForm.fileName) {
      toast.error('Select an employee, choose a file and give the document a name.');
      return;
    }
    const newDoc: DocumentRow = {
      id: Date.now().toString(),
      employee: uploadForm.employee,
      document: uploadForm.document.trim(),
      type: uploadForm.type,
      uploadedOn: new Date().toISOString().split('T')[0],
    };
    setDocuments((prev) => [newDoc, ...prev]);
    setUploadOpen(false);
    toast.success('Document uploaded successfully');
  };

  const handleTypeChange = (e: SelectChangeEvent) => {
    setFormData((prev) => ({ ...prev, type: e.target.value as EmployeeType }));
  };

  const handleStatusChange = (e: SelectChangeEvent) => {
    setFormData((prev) => ({ ...prev, status: e.target.value as EmployeeStatus }));
  };

  return (
    <Box sx={{ p: { xs: 2, sm: 3 }, width: '100%', maxWidth: '100%', overflow: 'hidden' }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
          Human Resources
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Manage teachers and staff, attendance, payroll, leave, performance, and documents.
        </Typography>
      </Box>

      <Card>
        <CardContent sx={{ p: { xs: 2, md: 3 } }}>
          <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
            <Tabs
              value={tabValue}
              onChange={handleTabChange}
              variant="scrollable"
              scrollButtons="auto"
              aria-label="hr management tabs"
            >
              <Tab label="Employees" />
              <Tab label="Attendance" />
              <Tab label="Payroll" />
              <Tab label="Leave Management" />
              <Tab label="Performance" />
              <Tab label="Documents" />
            </Tabs>
          </Box>

          {/* ---- Employees ---- */}
          <TabPanel value={tabValue} index={0}>
            <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 2 }}>
              <Button variant="contained" startIcon={<Add />} onClick={openAddDialog}>
                Add Employee
              </Button>
            </Box>
            {employees.length === 0 ? (
              <EmptyState message="No employees found. Add your first employee to get started." />
            ) : (
              <TableContainer component={Paper} variant="outlined" sx={{ overflowX: 'auto' }}>
                <Table sx={{ minWidth: 900 }}>
                  <TableHead>
                    <TableRow>
                      <TableCell>Name</TableCell>
                      <TableCell>Employee ID</TableCell>
                      <TableCell>Designation</TableCell>
                      <TableCell>Department</TableCell>
                      <TableCell>Type</TableCell>
                      <TableCell>Contact</TableCell>
                      <TableCell>Status</TableCell>
                      <TableCell align="right">Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {employees.map((employee) => (
                      <TableRow key={employee.id} hover>
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                            <Avatar sx={{ bgcolor: PRIMARY, width: 36, height: 36 }}>
                              {employee.type === 'Teacher' ? <School fontSize="small" /> : <Person fontSize="small" />}
                            </Avatar>
                            <Typography variant="subtitle2" fontWeight={600}>
                              {employee.name}
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell>{employee.employeeId}</TableCell>
                        <TableCell>{employee.designation}</TableCell>
                        <TableCell>{employee.department}</TableCell>
                        <TableCell>
                          <Chip
                            label={employee.type}
                            size="small"
                            color={employee.type === 'Teacher' ? 'primary' : 'default'}
                          />
                        </TableCell>
                        <TableCell>{employee.phone}</TableCell>
                        <TableCell>
                          <Chip
                            label={employee.status}
                            size="small"
                            color={employee.status === 'Active' ? 'success' : 'default'}
                          />
                        </TableCell>
                        <TableCell align="right">
                          <IconButton size="small" onClick={() => setViewEmployee(employee)} title="View Profile">
                            <Visibility />
                          </IconButton>
                          <IconButton size="small" onClick={() => openEditDialog(employee)} title="Edit">
                            <Edit />
                          </IconButton>
                          <IconButton size="small" color="error" onClick={() => handleDeleteEmployee(employee.id)} title="Delete">
                            <Delete />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            )}
          </TabPanel>

          {/* ---- Attendance ---- */}
          <TabPanel value={tabValue} index={1}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2, mb: 2 }}>
              <Typography variant="h6" fontWeight="bold">
                Monthly Attendance Summary
              </Typography>
              <FormControl size="small" sx={{ minWidth: 160 }}>
                <InputLabel>Month</InputLabel>
                <Select
                  label="Month"
                  value={attendanceMonth}
                  onChange={(e) => setAttendanceMonth(e.target.value)}
                >
                  {months.map((m) => (
                    <MenuItem key={m} value={m}>{m}</MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Box>
            {attendanceData.length === 0 ? (
              <EmptyState message="No attendance records for this month." />
            ) : (
              <TableContainer component={Paper} variant="outlined" sx={{ overflowX: 'auto' }}>
                <Table sx={{ minWidth: 700 }}>
                  <TableHead>
                    <TableRow>
                      <TableCell>Employee</TableCell>
                      <TableCell align="right">Present</TableCell>
                      <TableCell align="right">Absent</TableCell>
                      <TableCell align="right">Leaves</TableCell>
                      <TableCell align="right">Attendance %</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {attendanceData.map((row) => {
                      const total = row.present + row.absent + row.leaves;
                      const pct = total > 0 ? Math.round((row.present / total) * 100) : 0;
                      return (
                        <TableRow key={row.id} hover>
                          <TableCell>{row.employee}</TableCell>
                          <TableCell align="right">{row.present}</TableCell>
                          <TableCell align="right">{row.absent}</TableCell>
                          <TableCell align="right">{row.leaves}</TableCell>
                          <TableCell align="right">
                            <Chip
                              label={`${pct}%`}
                              size="small"
                              color={pct >= 90 ? 'success' : pct >= 75 ? 'warning' : 'error'}
                            />
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </TableContainer>
            )}
          </TabPanel>

          {/* ---- Payroll ---- */}
          <TabPanel value={tabValue} index={2}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2, mb: 2 }}>
              <Typography variant="h6" fontWeight="bold">
                Salary Statement
              </Typography>
              <Button variant="contained" startIcon={<PlayArrow />} onClick={handleRunPayroll}>
                Run Payroll
              </Button>
            </Box>
            {payrollData.length === 0 ? (
              <EmptyState message="No payroll records available." />
            ) : (
              <TableContainer component={Paper} variant="outlined" sx={{ overflowX: 'auto' }}>
                <Table sx={{ minWidth: 800 }}>
                  <TableHead>
                    <TableRow>
                      <TableCell>Employee</TableCell>
                      <TableCell align="right">Basic</TableCell>
                      <TableCell align="right">Allowances</TableCell>
                      <TableCell align="right">Deductions</TableCell>
                      <TableCell align="right">Net Pay</TableCell>
                      <TableCell align="right">Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {payrollData.map((row) => {
                      const net = row.basic + row.allowances - row.deductions;
                      return (
                        <TableRow key={row.id} hover>
                          <TableCell>{row.employee}</TableCell>
                          <TableCell align="right">{formatINR(row.basic)}</TableCell>
                          <TableCell align="right">{formatINR(row.allowances)}</TableCell>
                          <TableCell align="right">{formatINR(row.deductions)}</TableCell>
                          <TableCell align="right">
                            <Typography variant="body2" fontWeight={700} sx={{ color: GREEN }}>
                              {formatINR(net)}
                            </Typography>
                          </TableCell>
                          <TableCell align="right">
                            <Button
                              size="small"
                              variant="outlined"
                              startIcon={<ReceiptLong />}
                              onClick={() => handleGeneratePayslip(row.employee)}
                            >
                              Payslip
                            </Button>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </TableContainer>
            )}
          </TabPanel>

          {/* ---- Leave Management ---- */}
          <TabPanel value={tabValue} index={3}>
            <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>
              Leave Requests
            </Typography>
            {leaves.length === 0 ? (
              <EmptyState message="No leave requests to review." />
            ) : (
              <TableContainer component={Paper} variant="outlined" sx={{ overflowX: 'auto' }}>
                <Table sx={{ minWidth: 900 }}>
                  <TableHead>
                    <TableRow>
                      <TableCell>Employee</TableCell>
                      <TableCell>Type</TableCell>
                      <TableCell>From</TableCell>
                      <TableCell>To</TableCell>
                      <TableCell align="right">Days</TableCell>
                      <TableCell>Status</TableCell>
                      <TableCell align="right">Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {leaves.map((row) => (
                      <TableRow key={row.id} hover>
                        <TableCell>{row.employee}</TableCell>
                        <TableCell>{row.type}</TableCell>
                        <TableCell>{new Date(row.from).toLocaleDateString()}</TableCell>
                        <TableCell>{new Date(row.to).toLocaleDateString()}</TableCell>
                        <TableCell align="right">{row.days}</TableCell>
                        <TableCell>
                          <Chip label={row.status} size="small" color={leaveStatusColor(row.status)} />
                        </TableCell>
                        <TableCell align="right">
                          {row.status === 'Pending' ? (
                            <Stack direction="row" spacing={1} justifyContent="flex-end">
                              <Button
                                size="small"
                                variant="contained"
                                color="success"
                                onClick={() => handleLeaveAction(row.id, 'Approved')}
                              >
                                Approve
                              </Button>
                              <Button
                                size="small"
                                variant="outlined"
                                color="error"
                                onClick={() => handleLeaveAction(row.id, 'Rejected')}
                              >
                                Reject
                              </Button>
                            </Stack>
                          ) : (
                            <Typography variant="caption" color="text.secondary">
                              No actions
                            </Typography>
                          )}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            )}
          </TabPanel>

          {/* ---- Performance ---- */}
          <TabPanel value={tabValue} index={4}>
            <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>
              Performance Records
            </Typography>
            {performanceData.length === 0 ? (
              <EmptyState message="No performance records available." />
            ) : (
              <TableContainer component={Paper} variant="outlined" sx={{ overflowX: 'auto' }}>
                <Table sx={{ minWidth: 800 }}>
                  <TableHead>
                    <TableRow>
                      <TableCell>Employee</TableCell>
                      <TableCell>Period</TableCell>
                      <TableCell>Rating</TableCell>
                      <TableCell>Reviewer</TableCell>
                      <TableCell>Notes</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {performanceData.map((row) => (
                      <TableRow key={row.id} hover>
                        <TableCell>{row.employee}</TableCell>
                        <TableCell>{row.period}</TableCell>
                        <TableCell>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Rating value={row.rating} precision={0.5} size="small" readOnly />
                            <Typography variant="caption" color="text.secondary">
                              {row.rating.toFixed(1)}/5
                            </Typography>
                          </Box>
                        </TableCell>
                        <TableCell>{row.reviewer}</TableCell>
                        <TableCell>{row.notes}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            )}
          </TabPanel>

          {/* ---- Documents ---- */}
          <TabPanel value={tabValue} index={5}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2, mb: 2 }}>
              <Typography variant="h6" fontWeight="bold">
                Employee Documents
              </Typography>
              <Button variant="contained" startIcon={<Upload />} onClick={handleOpenUpload}>
                Upload Document
              </Button>
            </Box>
            {documents.length === 0 ? (
              <EmptyState message="No documents uploaded yet." />
            ) : (
              <TableContainer component={Paper} variant="outlined" sx={{ overflowX: 'auto' }}>
                <Table sx={{ minWidth: 700 }}>
                  <TableHead>
                    <TableRow>
                      <TableCell>Employee</TableCell>
                      <TableCell>Document</TableCell>
                      <TableCell>Type</TableCell>
                      <TableCell>Uploaded On</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {documents.map((row) => (
                      <TableRow key={row.id} hover>
                        <TableCell>{row.employee}</TableCell>
                        <TableCell>{row.document}</TableCell>
                        <TableCell>
                          <Chip label={row.type} size="small" variant="outlined" />
                        </TableCell>
                        <TableCell>{new Date(row.uploadedOn).toLocaleDateString()}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            )}
          </TabPanel>
        </CardContent>
      </Card>

      {/* Upload Document Dialog */}
      <Dialog open={uploadOpen} onClose={() => setUploadOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Upload Employee Document</DialogTitle>
        <DialogContent dividers>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 1 }}>
            <FormControl fullWidth>
              <InputLabel>Employee</InputLabel>
              <Select
                label="Employee"
                value={uploadForm.employee}
                onChange={(e) => setUploadForm((prev) => ({ ...prev, employee: e.target.value }))}
              >
                {employees.map((emp) => (
                  <MenuItem key={emp.id} value={emp.name}>{emp.name}</MenuItem>
                ))}
              </Select>
            </FormControl>
            <TextField
              fullWidth
              label="Document Name"
              value={uploadForm.document}
              onChange={(e) => setUploadForm((prev) => ({ ...prev, document: e.target.value }))}
            />
            <FormControl fullWidth>
              <InputLabel>Type</InputLabel>
              <Select
                label="Type"
                value={uploadForm.type}
                onChange={(e) => setUploadForm((prev) => ({ ...prev, type: e.target.value }))}
              >
                {['General', 'ID Proof', 'Contract', 'Certificate', 'Payslip', 'Offer Letter'].map((t) => (
                  <MenuItem key={t} value={t}>{t}</MenuItem>
                ))}
              </Select>
            </FormControl>
            <Button component="label" variant="outlined" startIcon={<Upload />}>
              {uploadForm.fileName || 'Choose file'}
              <input type="file" hidden onChange={handleUploadFile} />
            </Button>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setUploadOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleUploadSubmit}>Upload</Button>
        </DialogActions>
      </Dialog>

      {/* Add/Edit Employee Dialog */}
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>{editingId ? 'Edit Employee' : 'Add New Employee'}</DialogTitle>
        <DialogContent dividers>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, pt: 1 }}>
            <Box sx={{ flex: '1 1 200px', minWidth: 0 }}>
              <TextField
                fullWidth
                label="Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                error={Boolean(formErrors.name)}
                helperText={formErrors.name}
              />
            </Box>
            <Box sx={{ flex: '1 1 200px', minWidth: 0 }}>
              <TextField
                fullWidth
                label="Employee ID"
                value={formData.employeeId}
                onChange={(e) => setFormData({ ...formData, employeeId: e.target.value })}
                required
                error={Boolean(formErrors.employeeId)}
                helperText={formErrors.employeeId}
              />
            </Box>
            <Box sx={{ flex: '1 1 200px', minWidth: 0 }}>
              <TextField
                fullWidth
                label="Designation"
                value={formData.designation}
                onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                required
                error={Boolean(formErrors.designation)}
                helperText={formErrors.designation}
              />
            </Box>
            <Box sx={{ flex: '1 1 200px', minWidth: 0 }}>
              <TextField
                fullWidth
                label="Department"
                value={formData.department}
                onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                required
                error={Boolean(formErrors.department)}
                helperText={formErrors.department}
              />
            </Box>
            <Box sx={{ flex: '1 1 200px', minWidth: 0 }}>
              <FormControl fullWidth>
                <InputLabel>Type</InputLabel>
                <Select value={formData.type} label="Type" onChange={handleTypeChange}>
                  <MenuItem value="Teacher">Teacher</MenuItem>
                  <MenuItem value="Staff">Staff</MenuItem>
                </Select>
              </FormControl>
            </Box>
            <Box sx={{ flex: '1 1 200px', minWidth: 0 }}>
              <FormControl fullWidth>
                <InputLabel>Status</InputLabel>
                <Select value={formData.status} label="Status" onChange={handleStatusChange}>
                  <MenuItem value="Active">Active</MenuItem>
                  <MenuItem value="Inactive">Inactive</MenuItem>
                </Select>
              </FormControl>
            </Box>
            <Box sx={{ flex: '1 1 200px', minWidth: 0 }}>
              <TextField
                fullWidth
                label="Email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                error={Boolean(formErrors.email)}
                helperText={formErrors.email}
              />
            </Box>
            <Box sx={{ flex: '1 1 200px', minWidth: 0 }}>
              <TextField
                fullWidth
                label="Contact"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                required
                error={Boolean(formErrors.phone)}
                helperText={formErrors.phone}
              />
            </Box>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleSaveEmployee}>
            {editingId ? 'Update' : 'Add'} Employee
          </Button>
        </DialogActions>
      </Dialog>

      {/* View Profile Dialog */}
      <Dialog open={Boolean(viewEmployee)} onClose={() => setViewEmployee(null)} maxWidth="sm" fullWidth>
        <DialogTitle>Employee Profile</DialogTitle>
        <DialogContent dividers>
          {viewEmployee && (
            <Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
                <Avatar sx={{ bgcolor: PRIMARY, width: 56, height: 56 }}>
                  {viewEmployee.type === 'Teacher' ? <School /> : <Person />}
                </Avatar>
                <Box>
                  <Typography variant="h6" fontWeight={700}>
                    {viewEmployee.name}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {viewEmployee.designation}
                  </Typography>
                </Box>
              </Box>
              <Divider sx={{ mb: 2 }} />
              <Stack spacing={1.5}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Badge fontSize="small" color="action" />
                  <Typography variant="body2">
                    <strong>Employee ID:</strong> {viewEmployee.employeeId}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Person fontSize="small" color="action" />
                  <Typography variant="body2">
                    <strong>Department:</strong> {viewEmployee.department}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <School fontSize="small" color="action" />
                  <Typography variant="body2">
                    <strong>Type:</strong> {viewEmployee.type}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Email fontSize="small" color="action" />
                  <Typography variant="body2">
                    <strong>Email:</strong> {viewEmployee.email}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Phone fontSize="small" color="action" />
                  <Typography variant="body2">
                    <strong>Contact:</strong> {viewEmployee.phone}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Typography variant="body2">
                    <strong>Status:</strong>
                  </Typography>
                  <Chip
                    label={viewEmployee.status}
                    size="small"
                    color={viewEmployee.status === 'Active' ? 'success' : 'default'}
                  />
                </Box>
              </Stack>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setViewEmployee(null)}>Close</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default EmployeeManagement;
