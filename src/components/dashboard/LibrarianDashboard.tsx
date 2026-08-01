import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';
import {
  MenuBook,
  ImportContacts,
  LibraryBooks,
  WarningAmber,
  AttachMoney,
} from '@mui/icons-material';
import { alpha } from '@mui/material/styles';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { useAuth } from '../../contexts/AuthContext';
import { BRAND } from '../../config/brandColors';

const COLORS = {
  primary: BRAND.blue,
  dark: BRAND.navy,
  gold: BRAND.gold,
  green: BRAND.green,
  red: BRAND.red,
};

interface KpiCard {
  title: string;
  value: string;
  icon: React.ReactNode;
  color: string;
}

interface IssuedRecord {
  id: string;
  book: string;
  student: string;
  issueDate: string;
  dueDate: string;
  status: 'On Time' | 'Due Soon' | 'Overdue';
}

const kpiCards: KpiCard[] = [
  { title: 'Total Books', value: '8,420', icon: <MenuBook />, color: COLORS.primary },
  { title: 'Issued', value: '1,236', icon: <ImportContacts />, color: COLORS.dark },
  { title: 'Available', value: '7,184', icon: <LibraryBooks />, color: COLORS.green },
  { title: 'Overdue', value: '48', icon: <WarningAmber />, color: COLORS.red },
  { title: 'Fines Collected', value: '₹1,250', icon: <AttachMoney />, color: COLORS.gold },
];

const booksIssuedPerMonth = [
  { month: 'Feb', issued: 210 },
  { month: 'Mar', issued: 245 },
  { month: 'Apr', issued: 198 },
  { month: 'May', issued: 264 },
  { month: 'Jun', issued: 231 },
  { month: 'Jul', issued: 139 },
];

const categoryDistribution = [
  { name: 'Science', value: 2100, color: COLORS.primary },
  { name: 'Maths', value: 1650, color: COLORS.dark },
  { name: 'Literature', value: 1980, color: COLORS.gold },
  { name: 'History', value: 1490, color: COLORS.green },
  { name: 'Reference', value: 1200, color: BRAND.grey },
];

const recentlyIssued: IssuedRecord[] = [
  { id: '1', book: 'A Brief History of Time', student: 'Vivaan Reddy', issueDate: '2026-07-22', dueDate: '2026-08-05', status: 'On Time' },
  { id: '2', book: 'To Kill a Mockingbird', student: 'Diya Menon', issueDate: '2026-07-20', dueDate: '2026-08-02', status: 'Due Soon' },
  { id: '3', book: 'Calculus Made Easy', student: 'Kabir Nair', issueDate: '2026-07-10', dueDate: '2026-07-24', status: 'Overdue' },
  { id: '4', book: 'The Great Gatsby', student: 'Ishaan Gupta', issueDate: '2026-07-24', dueDate: '2026-08-07', status: 'On Time' },
  { id: '5', book: 'Sapiens', student: 'Ananya Iyer', issueDate: '2026-07-19', dueDate: '2026-08-01', status: 'Due Soon' },
];

const statusColor = (status: IssuedRecord['status']): 'success' | 'warning' | 'error' => {
  switch (status) {
    case 'On Time': return 'success';
    case 'Due Soon': return 'warning';
    case 'Overdue': return 'error';
  }
};

const LibrarianDashboard: React.FC = () => {
  const { user } = useAuth();
  const greetingName = user ? `${user.firstName} ${user.lastName}` : 'Librarian';

  return (
    <Box sx={{ p: { xs: 2, sm: 3 } }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Librarian Dashboard
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Welcome back, {greetingName}! Here is an overview of the library today.
        </Typography>
      </Box>

      {/* KPI Cards */}
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2.5, mb: 3 }}>
        {kpiCards.map((card) => (
          <Box key={card.title} sx={{ flex: '1 1 180px', minWidth: 0 }}>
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
                </Box>
                <Typography variant="h4" component="div" sx={{ mb: 0.25 }}>
                  {card.value}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {card.title}
                </Typography>
              </CardContent>
            </Card>
          </Box>
        ))}
      </Box>

      {/* Charts */}
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3, mb: 4 }}>
        <Box sx={{ flex: '1 1 600px', minWidth: 0 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                Books Issued per Month
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={booksIssuedPerMonth}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="issued" fill={COLORS.primary} name="Issued" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </Box>

        <Box sx={{ flex: '1 1 300px', minWidth: 0 }}>
          <Card>
            <CardContent>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                Category Distribution
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={categoryDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {categoryDistribution.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <Box sx={{ mt: 2 }}>
                {categoryDistribution.map((cat) => (
                  <Box
                    key={cat.name}
                    sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}
                  >
                    <Box sx={{ display: 'flex', alignItems: 'center' }}>
                      <Box sx={{ width: 12, height: 12, borderRadius: '50%', bgcolor: cat.color, mr: 1 }} />
                      <Typography variant="body2">{cat.name}</Typography>
                    </Box>
                    <Typography variant="body2" fontWeight="bold">
                      {cat.value.toLocaleString()}
                    </Typography>
                  </Box>
                ))}
              </Box>
            </CardContent>
          </Card>
        </Box>
      </Box>

      {/* Recently Issued */}
      <Box>
        <Card>
          <CardContent>
            <Typography variant="h6" fontWeight="bold" gutterBottom>
              Recently Issued
            </Typography>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Book</TableCell>
                    <TableCell>Student</TableCell>
                    <TableCell>Issue Date</TableCell>
                    <TableCell>Due Date</TableCell>
                    <TableCell>Status</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {recentlyIssued.map((record) => (
                    <TableRow key={record.id} hover>
                      <TableCell>
                        <Typography variant="subtitle2" fontWeight={600}>
                          {record.book}
                        </Typography>
                      </TableCell>
                      <TableCell>{record.student}</TableCell>
                      <TableCell>{new Date(record.issueDate).toLocaleDateString()}</TableCell>
                      <TableCell>{new Date(record.dueDate).toLocaleDateString()}</TableCell>
                      <TableCell>
                        <Chip label={record.status} color={statusColor(record.status)} size="small" />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
};

export default LibrarianDashboard;
