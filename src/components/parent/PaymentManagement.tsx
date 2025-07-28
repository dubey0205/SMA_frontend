import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Alert,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  useTheme,
} from '@mui/material';
import {
  Payment,
  CreditCard,
  AccountBalance,
  TrendingUp,
  Warning,
  CheckCircle,
  Schedule,
} from '@mui/icons-material';
import { useAuth } from '../../contexts/AuthContext';

interface Fee {
  id: string;
  studentId: string;
  type: string;
  amount: number;
  dueDate: string;
  status: string;
  description: string;
  academicYear: string;
}

interface PaymentType {
  id: string;
  feeId: string;
  studentId: string;
  amount: number;
  paymentMethod: string;
  transactionId: string;
  paymentDate: string;
  receiptNumber: string;
  status: string;
}

interface ChildPayment {
  childId: string;
  childName: string;
  totalFees: number;
  paidAmount: number;
  pendingAmount: number;
  overdueAmount: number;
  fees: Fee[];
  payments: PaymentType[];
}

const PaymentManagement: React.FC = () => {
  const theme = useTheme();
  const { user } = useAuth();
  const [childrenPayments, setChildrenPayments] = useState<ChildPayment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [paymentDialogOpen, setPaymentDialogOpen] = useState(false);
  const [selectedFee, setSelectedFee] = useState<Fee | null>(null);
  const [paymentAmount, setPaymentAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('card');

  useEffect(() => {
    const fetchPaymentData = async () => {
      try {
        setLoading(true);
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Mock payment data
        const mockData: ChildPayment[] = [
          {
            childId: '1',
            childName: 'Emma Johnson',
            totalFees: 5000,
            paidAmount: 3500,
            pendingAmount: 1000,
            overdueAmount: 500,
            fees: [
              {
                id: '1',
                studentId: '1',
                type: 'tuition',
                amount: 3000,
                dueDate: '2024-01-15',
                status: 'paid',
                description: 'Tuition Fee - Semester 1',
                academicYear: '2024-2025',
              },
              {
                id: '2',
                studentId: '1',
                type: 'transport',
                amount: 1000,
                dueDate: '2024-01-10',
                status: 'pending',
                description: 'Transport Fee - January',
                academicYear: '2024-2025',
              },
              {
                id: '3',
                studentId: '1',
                type: 'library',
                amount: 500,
                dueDate: '2023-12-20',
                status: 'overdue',
                description: 'Library Fee - December',
                academicYear: '2024-2025',
              },
            ],
            payments: [
              {
                id: '1',
                feeId: '1',
                studentId: '1',
                amount: 3000,
                paymentMethod: 'card',
                transactionId: 'TXN001',
                paymentDate: '2024-01-10',
                receiptNumber: 'RCP001',
                status: 'completed',
              },
            ],
          },
          {
            childId: '2',
            childName: 'Michael Johnson',
            totalFees: 4000,
            paidAmount: 2500,
            pendingAmount: 1000,
            overdueAmount: 500,
            fees: [
              {
                id: '4',
                studentId: '2',
                type: 'tuition',
                amount: 2500,
                dueDate: '2024-01-15',
                status: 'paid',
                description: 'Tuition Fee - Semester 1',
                academicYear: '2024-2025',
              },
              {
                id: '5',
                studentId: '2',
                type: 'laboratory',
                amount: 1000,
                dueDate: '2024-01-20',
                status: 'pending',
                description: 'Laboratory Fee - January',
                academicYear: '2024-2025',
              },
            ],
            payments: [
              {
                id: '2',
                feeId: '4',
                studentId: '2',
                amount: 2500,
                paymentMethod: 'bank_transfer',
                transactionId: 'TXN002',
                paymentDate: '2024-01-12',
                receiptNumber: 'RCP002',
                status: 'completed',
              },
            ],
          },
        ];
        
        setChildrenPayments(mockData);
      } catch (err) {
        setError('Failed to load payment information');
      } finally {
        setLoading(false);
      }
    };

    fetchPaymentData();
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid':
        return 'success';
      case 'pending':
        return 'warning';
      case 'overdue':
        return 'error';
      default:
        return 'default';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'paid':
        return <CheckCircle />;
      case 'pending':
        return <Schedule />;
      case 'overdue':
        return <Warning />;
      default:
        return <Payment />;
    }
  };

  const handlePayment = (fee: Fee) => {
    setSelectedFee(fee);
    setPaymentAmount(fee.amount.toString());
    setPaymentDialogOpen(true);
  };

  const handlePaymentSubmit = async () => {
    if (!selectedFee || !paymentAmount) return;
    
    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Update the fee status
      setChildrenPayments(prev => 
        prev.map(child => ({
          ...child,
          fees: child.fees.map(fee => 
            fee.id === selectedFee.id 
              ? { ...fee, status: 'paid' }
              : fee
          ),
          paidAmount: child.paidAmount + parseFloat(paymentAmount),
          pendingAmount: Math.max(0, child.pendingAmount - parseFloat(paymentAmount)),
        }))
      );
      
      setPaymentDialogOpen(false);
      setSelectedFee(null);
      setPaymentAmount('');
    } catch (error) {
      console.error('Payment failed:', error);
    }
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ p: 3 }}>
        <Alert severity="error">{error}</Alert>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
          Payment Management
        </Typography>
        <Typography variant="body1" color="text.secondary">
          View and manage payments for your children's education.
        </Typography>
      </Box>

      {childrenPayments.map((childPayment) => (
        <Card key={childPayment.childId} sx={{ mb: 3 }}>
          <CardContent>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
              <Typography variant="h6" fontWeight="bold">
                {childPayment.childName}
              </Typography>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <Chip
                  icon={<TrendingUp />}
                  label={`Paid: $${childPayment.paidAmount}`}
                  color="success"
                  variant="outlined"
                />
                <Chip
                  icon={<Schedule />}
                  label={`Pending: $${childPayment.pendingAmount}`}
                  color="warning"
                  variant="outlined"
                />
                {childPayment.overdueAmount > 0 && (
                  <Chip
                    icon={<Warning />}
                    label={`Overdue: $${childPayment.overdueAmount}`}
                    color="error"
                    variant="outlined"
                  />
                )}
              </Box>
            </Box>

            <TableContainer component={Paper} variant="outlined">
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Fee Description</TableCell>
                    <TableCell align="right">Amount</TableCell>
                    <TableCell align="center">Due Date</TableCell>
                    <TableCell align="center">Status</TableCell>
                    <TableCell align="center">Action</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {childPayment.fees.map((fee) => (
                    <TableRow key={fee.id}>
                      <TableCell>
                        <Typography variant="body2" fontWeight="medium">
                          {fee.description}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {fee.type.charAt(0).toUpperCase() + fee.type.slice(1)} Fee
                        </Typography>
                      </TableCell>
                      <TableCell align="right">
                        <Typography variant="body2" fontWeight="bold">
                          ${fee.amount}
                        </Typography>
                      </TableCell>
                      <TableCell align="center">
                        <Typography variant="body2">
                          {new Date(fee.dueDate).toLocaleDateString()}
                        </Typography>
                      </TableCell>
                      <TableCell align="center">
                        <Chip
                          icon={getStatusIcon(fee.status)}
                          label={fee.status.charAt(0).toUpperCase() + fee.status.slice(1)}
                          color={getStatusColor(fee.status) as any}
                          size="small"
                        />
                      </TableCell>
                      <TableCell align="center">
                        {fee.status !== 'paid' && (
                          <Button
                            variant="contained"
                            size="small"
                            startIcon={<Payment />}
                            onClick={() => handlePayment(fee)}
                            disabled={fee.status === 'paid'}
                          >
                            Pay Now
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </CardContent>
        </Card>
      ))}

      {/* Payment Dialog */}
      <Dialog open={paymentDialogOpen} onClose={() => setPaymentDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Payment sx={{ color: 'primary.main' }} />
            <Typography variant="h6">Make Payment</Typography>
          </Box>
        </DialogTitle>
        <DialogContent>
          {selectedFee && (
            <Box sx={{ mt: 2 }}>
              <Typography variant="body1" gutterBottom>
                <strong>Fee:</strong> {selectedFee.description}
              </Typography>
              <Typography variant="body1" gutterBottom>
                <strong>Amount:</strong> ${selectedFee.amount}
              </Typography>
              <Typography variant="body1" gutterBottom>
                <strong>Due Date:</strong> {new Date(selectedFee.dueDate).toLocaleDateString()}
              </Typography>
              
              <TextField
                fullWidth
                label="Payment Amount"
                type="number"
                value={paymentAmount}
                onChange={(e) => setPaymentAmount(e.target.value)}
                sx={{ mt: 2 }}
                InputProps={{
                  startAdornment: '$',
                }}
              />
              
              <TextField
                fullWidth
                select
                label="Payment Method"
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value)}
                sx={{ mt: 2 }}
              >
                <MenuItem value="card">
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <CreditCard />
                    Credit/Debit Card
                  </Box>
                </MenuItem>
                <MenuItem value="bank_transfer">
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <AccountBalance />
                    Bank Transfer
                  </Box>
                </MenuItem>
                <MenuItem value="online">
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Payment />
                    Online Payment
                  </Box>
                </MenuItem>
              </TextField>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setPaymentDialogOpen(false)}>Cancel</Button>
          <Button 
            variant="contained" 
            onClick={handlePaymentSubmit}
            disabled={!paymentAmount || parseFloat(paymentAmount) <= 0}
          >
            Process Payment
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default PaymentManagement; 