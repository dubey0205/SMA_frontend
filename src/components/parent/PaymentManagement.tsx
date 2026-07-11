import React, { useState, useEffect, useMemo } from 'react';
import toast from 'react-hot-toast';
import { useAuth } from '../../contexts/AuthContext';
import { useFees } from '../../contexts/FeeContext';
import type { FeeRecord } from '../../contexts/FeeContext';
import { formatINR } from '../../utils/format';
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

// A child's fees + totals, all DERIVED from the shared FeeContext so the numbers
// can never drift (this also removes the earlier "paying one child updated all
// children" class of bug — totals are computed, never hand-mutated).
interface ChildGroup {
  childId: string;
  childName: string;
  className: string;
  totalFees: number;
  paidAmount: number;
  pendingAmount: number;
  overdueAmount: number;
  fees: FeeRecord[];
}

const PaymentManagement: React.FC = () => {
  const { user } = useAuth();
  const { feesForParent, payFee } = useFees();
  const [loading, setLoading] = useState(true);
  const [error] = useState<string | null>(null);
  const [paymentDialogOpen, setPaymentDialogOpen] = useState(false);
  const [selectedFee, setSelectedFee] = useState<FeeRecord | null>(null);
  const [paymentAmount, setPaymentAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Card');

  // Brief loading shimmer for realism; the data itself is derived, not fetched.
  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 500);
    return () => clearTimeout(t);
  }, []);

  // Group this parent's fees (from the shared store) into per-child cards with
  // fully derived totals — recomputes automatically whenever a fee is paid.
  const childrenPayments = useMemo<ChildGroup[]>(() => {
    const myFees = feesForParent(user?.id ?? '');
    const byChild = new Map<string, ChildGroup>();
    for (const fee of myFees) {
      let group = byChild.get(fee.studentId);
      if (!group) {
        group = {
          childId: fee.studentId,
          childName: fee.studentName,
          className: `${fee.className} · ${fee.section}`,
          totalFees: 0,
          paidAmount: 0,
          pendingAmount: 0,
          overdueAmount: 0,
          fees: [],
        };
        byChild.set(fee.studentId, group);
      }
      group.fees.push(fee);
      group.totalFees += fee.amount;
      if (fee.status === 'paid') group.paidAmount += fee.amount;
      else if (fee.status === 'overdue') group.overdueAmount += fee.amount;
      else group.pendingAmount += fee.amount;
    }
    return Array.from(byChild.values());
  }, [feesForParent, user?.id]);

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

  const handlePayment = (fee: FeeRecord) => {
    setSelectedFee(fee);
    setPaymentAmount(fee.amount.toString());
    setPaymentMethod('Card');
    setPaymentDialogOpen(true);
  };

  const [processing, setProcessing] = useState(false);

  const handlePaymentSubmit = async () => {
    if (!selectedFee || !paymentAmount) return;
    setProcessing(true);
    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 1200));
      // Record through the shared store — flips the fee to paid AND creates a
      // receipt the accountant sees. Child totals recompute from the new state.
      const receipt = payFee(selectedFee.id, { amount: parseFloat(paymentAmount), method: paymentMethod });
      setPaymentDialogOpen(false);
      setSelectedFee(null);
      setPaymentAmount('');
      if (receipt) {
        toast.success(`Payment successful · Receipt ${receipt.receiptNo}`);
      } else {
        toast.success('Payment recorded.');
      }
    } catch (err) {
      console.error('Payment failed:', err);
      toast.error('Payment failed. Please try again.');
    } finally {
      setProcessing(false);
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

      {childrenPayments.length === 0 && (
        <Alert severity="info">No fee records found for your account yet.</Alert>
      )}

      {childrenPayments.map((childPayment) => (
        <Card key={childPayment.childId} sx={{ mb: 3 }}>
          <CardContent>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, flexWrap: 'wrap', gap: 1 }}>
              <Box>
                <Typography variant="h6" fontWeight="bold">
                  {childPayment.childName}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {childPayment.className}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                <Chip
                  icon={<TrendingUp />}
                  label={`Paid: ${formatINR(childPayment.paidAmount)}`}
                  color="success"
                  variant="outlined"
                />
                <Chip
                  icon={<Schedule />}
                  label={`Pending: ${formatINR(childPayment.pendingAmount)}`}
                  color="warning"
                  variant="outlined"
                />
                {childPayment.overdueAmount > 0 && (
                  <Chip
                    icon={<Warning />}
                    label={`Overdue: ${formatINR(childPayment.overdueAmount)}`}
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
                          {fee.feeType} Fee
                        </Typography>
                      </TableCell>
                      <TableCell align="right">
                        <Typography variant="body2" fontWeight="bold">
                          {formatINR(fee.amount)}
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
                          color={getStatusColor(fee.status)}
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
                <strong>Amount:</strong> {formatINR(selectedFee.amount)}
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
                  startAdornment: '₹',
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
                <MenuItem value="Card">
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <CreditCard fontSize="small" />
                    Credit/Debit Card
                  </Box>
                </MenuItem>
                <MenuItem value="Bank Transfer">
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <AccountBalance fontSize="small" />
                    Bank Transfer
                  </Box>
                </MenuItem>
                <MenuItem value="UPI">
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Payment fontSize="small" />
                    UPI / Online
                  </Box>
                </MenuItem>
              </TextField>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setPaymentDialogOpen(false)} disabled={processing}>Cancel</Button>
          <Button
            variant="contained"
            onClick={handlePaymentSubmit}
            disabled={processing || !paymentAmount || parseFloat(paymentAmount) <= 0}
          >
            {processing ? 'Processing…' : `Pay ${paymentAmount ? formatINR(parseFloat(paymentAmount)) : ''}`}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default PaymentManagement; 