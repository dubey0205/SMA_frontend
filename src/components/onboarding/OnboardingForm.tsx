import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Stepper,
  Step,
  StepLabel,
  Grid,
  Avatar,
  LinearProgress,
  Alert,
  InputAdornment,
  IconButton,
  Dialog,
  DialogContent,
  DialogTitle,
  DialogActions,
} from '@mui/material';
import {
  School,
  Person,
  Email,
  Phone,
  LocationOn,
  Business,
  Visibility,
  VisibilityOff,
  CheckCircle,
  ArrowForward,
  ArrowBack,
} from '@mui/icons-material';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useNavigate } from 'react-router-dom';

// Validation schemas for each step
const schoolSchema = yup.object({
  schoolName: yup.string().required('School name is required'),
  address: yup.string().required('Address is required'),
  phone: yup.string().required('Phone number is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  affiliationBoard: yup.string().required('Affiliation board is required'),
}).required();

const adminSchema = yup.object({
  firstName: yup.string().required('First name is required'),
  lastName: yup.string().required('Last name is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  phone: yup.string().required('Phone number is required'),
  password: yup.string().min(8, 'Password must be at least 8 characters').required('Password is required'),
  confirmPassword: yup.string().oneOf([yup.ref('password')], 'Passwords must match').required('Confirm password is required'),
}).required();

const otpSchema = yup.object({
  otp: yup.string().length(6, 'OTP must be 6 digits').required('OTP is required'),
}).required();

interface SchoolData {
  schoolName: string;
  address: string;
  phone: string;
  email: string;
  affiliationBoard: string;
}

interface AdminData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
}

interface OtpData {
  otp: string;
}

const OnboardingForm: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [otpDialogOpen, setOtpDialogOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const steps = ['School Information', 'Admin Details', 'Verification'];

  // Form hooks for each step
  const schoolForm = useForm<SchoolData>({
    resolver: yupResolver(schoolSchema),
  });

  const adminForm = useForm<AdminData>({
    resolver: yupResolver(adminSchema),
  });

  const otpForm = useForm<OtpData>({
    resolver: yupResolver(otpSchema),
  });

  const handleNext = async () => {
    setError('');
    
    if (activeStep === 0) {
      const isValid = await schoolForm.trigger();
      if (isValid) {
        setActiveStep(1);
      }
    } else if (activeStep === 1) {
      const isValid = await adminForm.trigger();
      if (isValid) {
        setOtpDialogOpen(true);
      }
    }
  };

  const handleBack = () => {
    setActiveStep((prevStep) => prevStep - 1);
  };

  const handleOtpSubmit = async (data: OtpData) => {
    setLoading(true);
    setError('');
    
    try {
      // Simulate OTP verification
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      if (data.otp === '123456') { // Mock OTP
        setOtpDialogOpen(false);
        setActiveStep(2);
        // Simulate successful onboarding
        await new Promise(resolve => setTimeout(resolve, 1000));
        navigate('/login');
      } else {
        setError('Invalid OTP. Please try again.');
      }
    } catch (error) {
      setError('Verification failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const resendOtp = async () => {
    setLoading(true);
    try {
      // Simulate sending OTP
      await new Promise(resolve => setTimeout(resolve, 1000));
      // In real app, this would send OTP to the admin's email/phone
    } catch (error) {
      setError('Failed to send OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const renderSchoolForm = () => (
    <Box component="form" onSubmit={schoolForm.handleSubmit(handleNext)}>
      <Grid container spacing={3}>
        <Grid item xs={12}>
          <Controller
            name="schoolName"
            control={schoolForm.control}
            render={({ field, fieldState }) => (
              <TextField
                {...field}
                fullWidth
                label="School Name"
                error={!!fieldState.error}
                helperText={fieldState.error?.message}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <School color="action" />
                    </InputAdornment>
                  ),
                }}
              />
            )}
          />
        </Grid>
        <Grid item xs={12}>
          <Controller
            name="address"
            control={schoolForm.control}
            render={({ field, fieldState }) => (
              <TextField
                {...field}
                fullWidth
                label="Address"
                multiline
                rows={3}
                error={!!fieldState.error}
                helperText={fieldState.error?.message}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LocationOn color="action" />
                    </InputAdornment>
                  ),
                }}
              />
            )}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <Controller
            name="phone"
            control={schoolForm.control}
            render={({ field, fieldState }) => (
              <TextField
                {...field}
                fullWidth
                label="Phone Number"
                error={!!fieldState.error}
                helperText={fieldState.error?.message}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Phone color="action" />
                    </InputAdornment>
                  ),
                }}
              />
            )}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <Controller
            name="email"
            control={schoolForm.control}
            render={({ field, fieldState }) => (
              <TextField
                {...field}
                fullWidth
                label="Email Address"
                type="email"
                error={!!fieldState.error}
                helperText={fieldState.error?.message}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Email color="action" />
                    </InputAdornment>
                  ),
                }}
              />
            )}
          />
        </Grid>
        <Grid item xs={12}>
          <Controller
            name="affiliationBoard"
            control={schoolForm.control}
            render={({ field, fieldState }) => (
              <TextField
                {...field}
                fullWidth
                label="Affiliation Board"
                error={!!fieldState.error}
                helperText={fieldState.error?.message}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Business color="action" />
                    </InputAdornment>
                  ),
                }}
              />
            )}
          />
        </Grid>
      </Grid>
    </Box>
  );

  const renderAdminForm = () => (
    <Box component="form" onSubmit={adminForm.handleSubmit(handleNext)}>
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Controller
            name="firstName"
            control={adminForm.control}
            render={({ field, fieldState }) => (
              <TextField
                {...field}
                fullWidth
                label="First Name"
                error={!!fieldState.error}
                helperText={fieldState.error?.message}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Person color="action" />
                    </InputAdornment>
                  ),
                }}
              />
            )}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <Controller
            name="lastName"
            control={adminForm.control}
            render={({ field, fieldState }) => (
              <TextField
                {...field}
                fullWidth
                label="Last Name"
                error={!!fieldState.error}
                helperText={fieldState.error?.message}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Person color="action" />
                    </InputAdornment>
                  ),
                }}
              />
            )}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <Controller
            name="email"
            control={adminForm.control}
            render={({ field, fieldState }) => (
              <TextField
                {...field}
                fullWidth
                label="Email Address"
                type="email"
                error={!!fieldState.error}
                helperText={fieldState.error?.message}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Email color="action" />
                    </InputAdornment>
                  ),
                }}
              />
            )}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <Controller
            name="phone"
            control={adminForm.control}
            render={({ field, fieldState }) => (
              <TextField
                {...field}
                fullWidth
                label="Phone Number"
                error={!!fieldState.error}
                helperText={fieldState.error?.message}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Phone color="action" />
                    </InputAdornment>
                  ),
                }}
              />
            )}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <Controller
            name="password"
            control={adminForm.control}
            render={({ field, fieldState }) => (
              <TextField
                {...field}
                fullWidth
                label="Password"
                type={showPassword ? 'text' : 'password'}
                error={!!fieldState.error}
                helperText={fieldState.error?.message}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Person color="action" />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowPassword(!showPassword)}
                        edge="end"
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
            )}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <Controller
            name="confirmPassword"
            control={adminForm.control}
            render={({ field, fieldState }) => (
              <TextField
                {...field}
                fullWidth
                label="Confirm Password"
                type={showConfirmPassword ? 'text' : 'password'}
                error={!!fieldState.error}
                helperText={fieldState.error?.message}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Person color="action" />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        edge="end"
                      >
                        {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
            )}
          />
        </Grid>
      </Grid>
    </Box>
  );

  const renderVerificationStep = () => (
    <Box sx={{ textAlign: 'center', py: 4 }}>
      <CheckCircle sx={{ fontSize: 80, color: 'success.main', mb: 2 }} />
      <Typography variant="h4" gutterBottom fontWeight="bold">
        Setup Complete!
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
        Your school has been successfully registered. You can now log in to access your dashboard.
      </Typography>
      <Button
        variant="contained"
        size="large"
        onClick={() => navigate('/login')}
        startIcon={<ArrowForward />}
      >
        Go to Login
      </Button>
    </Box>
  );

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #E3F2FD 0%, #BBDEFB 50%, #90CAF9 100%)',
        p: 2,
      }}
    >
      <Card
        sx={{
          maxWidth: 800,
          width: '100%',
          borderRadius: 4,
          overflow: 'visible',
        }}
      >
        <CardContent sx={{ p: 4 }}>
          {/* Header */}
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Avatar
              sx={{
                width: 80,
                height: 80,
                bgcolor: 'primary.main',
                mx: 'auto',
                mb: 2,
              }}
            >
              <School sx={{ fontSize: 40 }} />
            </Avatar>
            <Typography variant="h4" component="h1" gutterBottom fontWeight="bold">
              School Registration
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Complete the setup for your school management system
            </Typography>
          </Box>

          {/* Stepper */}
          <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>

          {/* Progress Bar */}
          <LinearProgress
            variant="determinate"
            value={((activeStep + 1) / steps.length) * 100}
            sx={{ mb: 4, height: 8, borderRadius: 4 }}
          />

          {/* Error Alert */}
          {error && (
            <Alert severity="error" sx={{ mb: 3 }}>
              {error}
            </Alert>
          )}

          {/* Form Content */}
          <Box sx={{ minHeight: 400 }}>
            {activeStep === 0 && renderSchoolForm()}
            {activeStep === 1 && renderAdminForm()}
            {activeStep === 2 && renderVerificationStep()}
          </Box>

          {/* Navigation Buttons */}
          {activeStep < 2 && (
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
              <Button
                disabled={activeStep === 0}
                onClick={handleBack}
                startIcon={<ArrowBack />}
              >
                Back
              </Button>
              <Button
                variant="contained"
                onClick={handleNext}
                endIcon={<ArrowForward />}
                disabled={loading}
              >
                {activeStep === steps.length - 2 ? 'Verify & Complete' : 'Next'}
              </Button>
            </Box>
          )}
        </CardContent>
      </Card>

      {/* OTP Verification Dialog */}
      <Dialog
        open={otpDialogOpen}
        onClose={() => !loading && setOtpDialogOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          <Typography variant="h6" fontWeight="bold">
            Verify Your Account
          </Typography>
        </DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            We've sent a 6-digit verification code to your email/phone. Please enter it below.
          </Typography>
          <Box component="form" onSubmit={otpForm.handleSubmit(handleOtpSubmit)}>
            <Controller
              name="otp"
              control={otpForm.control}
              render={({ field, fieldState }) => (
                <TextField
                  {...field}
                  fullWidth
                  label="Enter OTP"
                  placeholder="123456"
                  error={!!fieldState.error}
                  helperText={fieldState.error?.message}
                  sx={{ mb: 2 }}
                />
              )}
            />
            <Typography variant="caption" color="text.secondary">
              Demo OTP: <strong>123456</strong>
            </Typography>
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button
            onClick={resendOtp}
            disabled={loading}
            variant="outlined"
          >
            Resend OTP
          </Button>
          <Button
            onClick={otpForm.handleSubmit(handleOtpSubmit)}
            variant="contained"
            disabled={loading}
          >
            {loading ? 'Verifying...' : 'Verify'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default OnboardingForm; 