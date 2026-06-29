import React, { useMemo, useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Tabs,
  Tab,
  Button,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Alert,
} from '@mui/material';
import { FileDownload, GridOn, PictureAsPdf } from '@mui/icons-material';
import { alpha } from '@mui/material/styles';
import { downloadExcel, exportPdf } from '../../utils/exporters';
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend,
} from 'recharts';
import { toast } from 'react-hot-toast';
import TabPanel from '../common/TabPanel';
import { BRAND } from '../../config/brandColors';
import { formatDate, formatINR } from '../../utils/format';

// ----- Palette -----
const COLORS = {
  primary: BRAND.blue,
  navy: BRAND.navy,
  gold: BRAND.gold,
  green: BRAND.green,
  red: BRAND.red,
};

type FeeStatus = 'pending' | 'paid' | 'overdue';

interface FeeRecord {
  id: string;
  student: string;
  className: string;
  section: string;
  feeType: string;
  amountDue: number;
  dueDate: string;
  status: FeeStatus;
  parentContact: string;
}

interface PaymentRecord {
  id: string;
  receiptNo: string;
  student: string;
  amount: number;
  method: string;
  date: string;
}

const statusColor = (status: FeeStatus): 'success' | 'warning' | 'error' => {
  switch (status) {
    case 'paid':
      return 'success';
    case 'pending':
      return 'warning';
    case 'overdue':
      return 'error';
    default:
      return 'warning';
  }
};

const initialFees: FeeRecord[] = [
  { id: '1', student: 'Emma Johnson', className: 'Grade 10', section: 'A', feeType: 'Tuition', amountDue: 1500, dueDate: '2026-07-05', status: 'pending', parentContact: '+91 98765 43210' },
  { id: '2', student: 'Liam Smith', className: 'Grade 9', section: 'B', feeType: 'Transport', amountDue: 400, dueDate: '2026-06-10', status: 'overdue', parentContact: '+91 91234 56780' },
  { id: '3', student: 'Olivia Brown', className: 'Grade 11', section: 'A', feeType: 'Lab', amountDue: 600, dueDate: '2026-07-12', status: 'pending', parentContact: '+91 87654 32109' },
  { id: '4', student: 'Noah Davis', className: 'Grade 8', section: 'C', feeType: 'Library', amountDue: 200, dueDate: '2026-06-01', status: 'paid', parentContact: '+91 76543 21098' },
  { id: '5', student: 'Ava Wilson', className: 'Grade 12', section: 'A', feeType: 'Tuition', amountDue: 2000, dueDate: '2026-07-15', status: 'pending', parentContact: '+91 99887 76655' },
  { id: '6', student: 'Sophia Miller', className: 'Grade 7', section: 'B', feeType: 'Misc', amountDue: 150, dueDate: '2026-06-08', status: 'overdue', parentContact: '+91 70123 45678' },
  { id: '7', student: 'Mason Garcia', className: 'Grade 10', section: 'B', feeType: 'Tuition', amountDue: 1500, dueDate: '2026-05-30', status: 'paid', parentContact: '+91 88990 11223' },
];

const recentPayments: PaymentRecord[] = [
  { id: '1', receiptNo: 'RCPT-1001', student: 'Noah Davis', amount: 200, method: 'Card', date: '2026-06-01' },
  { id: '2', receiptNo: 'RCPT-1002', student: 'Mason Garcia', amount: 1500, method: 'Bank Transfer', date: '2026-05-30' },
  { id: '3', receiptNo: 'RCPT-1003', student: 'Ava Wilson', amount: 2000, method: 'UPI', date: '2026-05-28' },
  { id: '4', receiptNo: 'RCPT-1004', student: 'Emma Johnson', amount: 1500, method: 'Cash', date: '2026-05-25' },
  { id: '5', receiptNo: 'RCPT-1005', student: 'Liam Smith', amount: 400, method: 'Card', date: '2026-05-22' },
];

interface ClassMonthCollection {
  className: string;
  month: string;
  collected: number;
}

// Months covered by the monthly collection dataset (Jan–Jun 2026), in order.
const reportMonths = ['January', 'February', 'March', 'April', 'May', 'June'];
const reportGrades = ['Grade 7', 'Grade 8', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'];

// Per-class, per-month collection figures with varying amounts.
const collectionByClassMonth: ClassMonthCollection[] = [
  { className: 'Grade 7', month: 'January', collected: 1200 },
  { className: 'Grade 7', month: 'February', collected: 1400 },
  { className: 'Grade 7', month: 'March', collected: 1100 },
  { className: 'Grade 7', month: 'April', collected: 1600 },
  { className: 'Grade 7', month: 'May', collected: 1300 },
  { className: 'Grade 7', month: 'June', collected: 1400 },
  { className: 'Grade 8', month: 'January', collected: 1800 },
  { className: 'Grade 8', month: 'February', collected: 2000 },
  { className: 'Grade 8', month: 'March', collected: 2200 },
  { className: 'Grade 8', month: 'April', collected: 1900 },
  { className: 'Grade 8', month: 'May', collected: 2100 },
  { className: 'Grade 8', month: 'June', collected: 2000 },
  { className: 'Grade 9', month: 'January', collected: 2400 },
  { className: 'Grade 9', month: 'February', collected: 2600 },
  { className: 'Grade 9', month: 'March', collected: 2300 },
  { className: 'Grade 9', month: 'April', collected: 2800 },
  { className: 'Grade 9', month: 'May', collected: 2500 },
  { className: 'Grade 9', month: 'June', collected: 2400 },
  { className: 'Grade 10', month: 'January', collected: 3600 },
  { className: 'Grade 10', month: 'February', collected: 3800 },
  { className: 'Grade 10', month: 'March', collected: 3500 },
  { className: 'Grade 10', month: 'April', collected: 4000 },
  { className: 'Grade 10', month: 'May', collected: 3700 },
  { className: 'Grade 10', month: 'June', collected: 3400 },
  { className: 'Grade 11', month: 'January', collected: 2900 },
  { className: 'Grade 11', month: 'February', collected: 3100 },
  { className: 'Grade 11', month: 'March', collected: 2800 },
  { className: 'Grade 11', month: 'April', collected: 3300 },
  { className: 'Grade 11', month: 'May', collected: 3000 },
  { className: 'Grade 11', month: 'June', collected: 2900 },
  { className: 'Grade 12', month: 'January', collected: 4100 },
  { className: 'Grade 12', month: 'February', collected: 4300 },
  { className: 'Grade 12', month: 'March', collected: 4000 },
  { className: 'Grade 12', month: 'April', collected: 4500 },
  { className: 'Grade 12', month: 'May', collected: 4200 },
  { className: 'Grade 12', month: 'June', collected: 3900 },
];

const reportClassOptions = ['All Classes', ...reportGrades];
const reportMonthOptions = ['All Months', ...reportMonths];

const classOptions = ['All Classes', 'Grade 7', 'Grade 8', 'Grade 9', 'Grade 10', 'Grade 11', 'Grade 12'];
const sectionOptions = ['All Sections', 'A', 'B', 'C', 'D'];
const statusOptions: Array<'all' | FeeStatus> = ['all', 'pending', 'paid', 'overdue'];
const periodOptions = [
  { value: 'monthly', label: 'Monthly' },
  { value: 'quarterly', label: 'Quarterly' },
  { value: 'half-yearly', label: 'Half-Yearly' },
  { value: 'annual', label: 'Annual' },
];

// Academic reporting-period filter, evaluated against the current academic year.
const REF_YEAR = 2026;
const REF_MONTH = 5; // June (0-indexed)
const isInPeriod = (dueDate: string, period: string): boolean => {
  const d = new Date(dueDate);
  if (Number.isNaN(d.getTime())) return true;
  if (d.getFullYear() !== REF_YEAR) return period === 'annual';
  const m = d.getMonth();
  switch (period) {
    case 'monthly':
      return m === REF_MONTH;
    case 'quarterly':
      return m >= 3 && m <= 5; // Apr–Jun
    case 'half-yearly':
      return m >= 0 && m <= 5; // Jan–Jun
    case 'annual':
    default:
      return true;
  }
};

const FeeManagement: React.FC = () => {
  const [tabValue, setTabValue] = useState(0);
  const [fees, setFees] = useState<FeeRecord[]>(initialFees);
  const [filterClass, setFilterClass] = useState('All Classes');
  const [filterSection, setFilterSection] = useState('All Sections');
  const [filterStatus, setFilterStatus] = useState<'all' | FeeStatus>('all');
  const [filterPeriod, setFilterPeriod] = useState('annual');

  // Filters used ONLY by the Financial Reports tab.
  const [reportClass, setReportClass] = useState('All Classes');
  const [reportMonth, setReportMonth] = useState('All Months');

  const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  const filteredFees = useMemo(
    () =>
      fees.filter((fee) => {
        const matchesClass = filterClass === 'All Classes' || fee.className === filterClass;
        const matchesSection = filterSection === 'All Sections' || fee.section === filterSection;
        const matchesStatus = filterStatus === 'all' || fee.status === filterStatus;
        const matchesPeriod = isInPeriod(fee.dueDate, filterPeriod);
        return matchesClass && matchesSection && matchesStatus && matchesPeriod;
      }),
    [fees, filterClass, filterSection, filterStatus, filterPeriod]
  );

  const handleMarkAsPaid = (id: string) => {
    setFees((prev) => prev.map((fee) => (fee.id === id ? { ...fee, status: 'paid' } : fee)));
    toast.success('Fee marked as paid');
  };

  // ----- Pending Fees report (respects the active filters) -----
  const buildPendingRows = () =>
    filteredFees
      .filter((f) => f.status !== 'paid')
      .map((f) => ({
        'Student Name': f.student,
        Class: f.className,
        Section: f.section,
        'Fee Type': f.feeType,
        'Amount Due': f.amountDue,
        'Due Date': f.dueDate,
        'Parent Contact': f.parentContact,
      }));

  const periodLabel = periodOptions.find((p) => p.value === filterPeriod)?.label ?? 'Annual';
  const reportSubtitle = `Class: ${filterClass} · Section: ${filterSection} · Period: ${periodLabel}`;

  const handleExportPendingExcel = async () => {
    const rows = buildPendingRows();
    if (!rows.length) {
      toast.error('No pending fees match the current filters');
      return;
    }
    await downloadExcel('pending-fees.xlsx', rows, 'Pending Fees');
    toast.success('Pending fees exported to Excel');
  };

  const handleExportPendingPdf = async () => {
    const rows = buildPendingRows();
    if (!rows.length) {
      toast.error('No pending fees match the current filters');
      return;
    }
    const columns = [
      { header: 'Student Name', dataKey: 'Student Name' },
      { header: 'Class', dataKey: 'Class' },
      { header: 'Section', dataKey: 'Section' },
      { header: 'Fee Type', dataKey: 'Fee Type' },
      { header: 'Amount Due', dataKey: 'Amount Due' },
      { header: 'Due Date', dataKey: 'Due Date' },
      { header: 'Parent Contact', dataKey: 'Parent Contact' },
    ];
    await exportPdf('pending-fees.pdf', 'Pending Fees Report', columns, rows, reportSubtitle);
    toast.success('Pending fees exported to PDF');
  };

  const handleExportReport = async () => {
    const rows = fees.map((f) => ({
      Student: f.student,
      Class: f.className,
      Section: f.section,
      'Fee Type': f.feeType,
      'Amount Due': f.amountDue,
      'Due Date': f.dueDate,
      Status: f.status,
      'Parent Contact': f.parentContact,
    }));
    await downloadExcel('financial-report.xlsx', rows, 'Fees');
    toast.success('Report exported');
  };

  // ----- Financial Reports tab: class/month-aware derivations -----
  // Rows from the monthly dataset matching the report filters.
  const filteredReportRows = useMemo(
    () =>
      collectionByClassMonth.filter((row) => {
        const matchesClass = reportClass === 'All Classes' || row.className === reportClass;
        const matchesMonth = reportMonth === 'All Months' || row.month === reportMonth;
        return matchesClass && matchesMonth;
      }),
    [reportClass, reportMonth]
  );

  // Chart data: one bar per class, summing collected across the selected month(s).
  const reportChartData = useMemo(() => {
    const grades = reportClass === 'All Classes' ? reportGrades : [reportClass];
    return grades.map((className) => ({
      className,
      collected: filteredReportRows
        .filter((row) => row.className === className)
        .reduce((sum, row) => sum + row.collected, 0),
    }));
  }, [filteredReportRows, reportClass]);

  // KPI cards: Total Collected responds to the report filters; status splits
  // are estimated proportions so the cards stay meaningful under filtering.
  const reportCards = useMemo(() => {
    const totalCollected = filteredReportRows.reduce((sum, row) => sum + row.collected, 0);
    const pending = Math.round(totalCollected * 0.25);
    const overdue = Math.round(totalCollected * 0.1);
    const totalBilled = totalCollected + pending + overdue;
    return [
      { title: 'Total Billed', value: totalBilled, color: COLORS.navy },
      { title: 'Total Collected', value: totalCollected, color: COLORS.green },
      { title: 'Pending', value: pending, color: COLORS.gold },
      { title: 'Overdue', value: overdue, color: COLORS.red },
    ];
  }, [filteredReportRows]);

  return (
    <Box sx={{ p: { xs: 2, sm: 3 } }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
          Fee Management
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Track fee collection, record payments and review financial reports.
        </Typography>
      </Box>

      <Card>
        <CardContent sx={{ p: { xs: 2, md: 3 } }}>
          <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
            <Tabs value={tabValue} onChange={handleTabChange} aria-label="fee management tabs">
              <Tab label="Fee Collection" />
              <Tab label="Payments" />
              <Tab label="Financial Reports" />
            </Tabs>
          </Box>

          {/* ----- Fee Collection ----- */}
          <TabPanel value={tabValue} index={0}>
            <Box
              sx={{
                display: 'flex',
                gap: 2,
                mb: 3,
                flexDirection: { xs: 'column', sm: 'row' },
                alignItems: { xs: 'stretch', sm: 'center' },
              }}
            >
              <FormControl size="small" sx={{ minWidth: { xs: '100%', sm: 160 } }}>
                <InputLabel>Class</InputLabel>
                <Select label="Class" value={filterClass} onChange={(e) => setFilterClass(e.target.value)}>
                  {classOptions.map((o) => (
                    <MenuItem key={o} value={o}>
                      {o}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              <FormControl size="small" sx={{ minWidth: { xs: '100%', sm: 150 } }}>
                <InputLabel>Section</InputLabel>
                <Select label="Section" value={filterSection} onChange={(e) => setFilterSection(e.target.value)}>
                  {sectionOptions.map((o) => (
                    <MenuItem key={o} value={o}>{o}</MenuItem>
                  ))}
                </Select>
              </FormControl>
              <FormControl size="small" sx={{ minWidth: { xs: '100%', sm: 160 } }}>
                <InputLabel>Status</InputLabel>
                <Select
                  label="Status"
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value as 'all' | FeeStatus)}
                >
                  {statusOptions.map((o) => (
                    <MenuItem key={o} value={o}>
                      {o === 'all' ? 'All Statuses' : o.charAt(0).toUpperCase() + o.slice(1)}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
              <FormControl size="small" sx={{ minWidth: { xs: '100%', sm: 150 } }}>
                <InputLabel>Period</InputLabel>
                <Select label="Period" value={filterPeriod} onChange={(e) => setFilterPeriod(e.target.value)}>
                  {periodOptions.map((o) => (
                    <MenuItem key={o.value} value={o.value}>{o.label}</MenuItem>
                  ))}
                </Select>
              </FormControl>
              <Box sx={{ display: 'flex', gap: 1, ml: { sm: 'auto' }, flexWrap: 'wrap' }}>
                <Button size="small" variant="outlined" startIcon={<GridOn />} onClick={handleExportPendingExcel}>
                  Pending · Excel
                </Button>
                <Button size="small" variant="outlined" color="error" startIcon={<PictureAsPdf />} onClick={handleExportPendingPdf}>
                  Pending · PDF
                </Button>
              </Box>
            </Box>

            {filteredFees.length === 0 ? (
              <Alert severity="info">No fee records match the selected filters.</Alert>
            ) : (
              <TableContainer component={Paper} sx={{ width: '100%', overflowX: 'auto' }}>
                <Table sx={{ minWidth: 900 }}>
                  <TableHead>
                    <TableRow>
                      <TableCell>Student</TableCell>
                      <TableCell>Class</TableCell>
                      <TableCell>Section</TableCell>
                      <TableCell>Fee Type</TableCell>
                      <TableCell align="right">Amount Due</TableCell>
                      <TableCell>Due Date</TableCell>
                      <TableCell>Status</TableCell>
                      <TableCell>Parent Contact</TableCell>
                      <TableCell align="right">Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {filteredFees.map((fee) => (
                      <TableRow key={fee.id} hover>
                        <TableCell>
                          <Typography variant="subtitle2" fontWeight={600}>
                            {fee.student}
                          </Typography>
                        </TableCell>
                        <TableCell>{fee.className}</TableCell>
                        <TableCell>{fee.section}</TableCell>
                        <TableCell>{fee.feeType}</TableCell>
                        <TableCell align="right">{formatINR(fee.amountDue)}</TableCell>
                        <TableCell>{formatDate(fee.dueDate)}</TableCell>
                        <TableCell>
                          <Chip label={fee.status} color={statusColor(fee.status)} size="small" />
                        </TableCell>
                        <TableCell>{fee.parentContact}</TableCell>
                        <TableCell align="right">
                          <Button
                            variant="contained"
                            size="small"
                            color="success"
                            disabled={fee.status === 'paid'}
                            onClick={() => handleMarkAsPaid(fee.id)}
                          >
                            Mark as Paid
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            )}
          </TabPanel>

          {/* ----- Payments ----- */}
          <TabPanel value={tabValue} index={1}>
            {recentPayments.length === 0 ? (
              <Alert severity="info">No payments recorded yet.</Alert>
            ) : (
              <TableContainer component={Paper} sx={{ width: '100%', overflowX: 'auto' }}>
                <Table sx={{ minWidth: 700 }}>
                  <TableHead>
                    <TableRow>
                      <TableCell>Receipt #</TableCell>
                      <TableCell>Student</TableCell>
                      <TableCell align="right">Amount</TableCell>
                      <TableCell>Method</TableCell>
                      <TableCell>Date</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {recentPayments.map((payment) => (
                      <TableRow key={payment.id} hover>
                        <TableCell>
                          <Typography variant="subtitle2" fontWeight={600}>
                            {payment.receiptNo}
                          </Typography>
                        </TableCell>
                        <TableCell>{payment.student}</TableCell>
                        <TableCell align="right">{formatINR(payment.amount)}</TableCell>
                        <TableCell>{payment.method}</TableCell>
                        <TableCell>{formatDate(payment.date)}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            )}
          </TabPanel>

          {/* ----- Financial Reports ----- */}
          <TabPanel value={tabValue} index={2}>
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 2,
                mb: 3,
              }}
            >
              <Typography variant="h6" fontWeight="bold">
                Financial Summary
              </Typography>
              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center' }}>
                <FormControl size="small" sx={{ minWidth: { xs: '100%', sm: 160 } }}>
                  <InputLabel>Class</InputLabel>
                  <Select label="Class" value={reportClass} onChange={(e) => setReportClass(e.target.value)}>
                    {reportClassOptions.map((o) => (
                      <MenuItem key={o} value={o}>
                        {o}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
                <FormControl size="small" sx={{ minWidth: { xs: '100%', sm: 160 } }}>
                  <InputLabel>Month</InputLabel>
                  <Select label="Month" value={reportMonth} onChange={(e) => setReportMonth(e.target.value)}>
                    {reportMonthOptions.map((o) => (
                      <MenuItem key={o} value={o}>
                        {o}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
                <Button variant="contained" startIcon={<FileDownload />} onClick={handleExportReport}>
                  Export Report
                </Button>
              </Box>
            </Box>

            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2.5, mb: 4 }}>
              {reportCards.map((card) => (
                <Box key={card.title} sx={{ flex: '1 1 200px', minWidth: 0 }}>
                  <Card variant="outlined" sx={{ height: '100%' }}>
                    <CardContent>
                      <Box
                        sx={{
                          display: 'inline-block',
                          px: 1,
                          py: 0.25,
                          borderRadius: 1.5,
                          mb: 1.5,
                          bgcolor: alpha(card.color, 0.12),
                          color: card.color,
                        }}
                      >
                        <Typography variant="caption" sx={{ fontWeight: 700, color: 'inherit' }}>
                          {card.title}
                        </Typography>
                      </Box>
                      <Typography variant="h5" fontWeight="bold">
                        {formatINR(card.value)}
                      </Typography>
                    </CardContent>
                  </Card>
                </Box>
              ))}
            </Box>

            <Card variant="outlined">
              <CardContent>
                <Typography variant="h6" fontWeight="bold" gutterBottom>
                  Collection by Class
                  {reportMonth !== 'All Months' ? ` · ${reportMonth}` : ''}
                </Typography>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={reportChartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="className" />
                    <YAxis />
                    <Tooltip formatter={(v: number) => formatINR(v)} />
                    <Legend />
                    <Bar dataKey="collected" fill={COLORS.primary} name="Collected" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabPanel>
        </CardContent>
      </Card>
    </Box>
  );
};

export default FeeManagement;
