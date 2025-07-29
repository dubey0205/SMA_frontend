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
  Link,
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
import VidyaHiveLogo from '../common/VidyaHiveLogo';

// Validation schemas for each step
const schoolCodeSchema = yup.object({
  schoolCode: yup.string().required('School code is required').min(6, 'School code must be at least 6 characters'),
}).required();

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

interface SchoolCodeData {
  schoolCode: string;
}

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
  const [demoRequestDialogOpen, setDemoRequestDialogOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [demoRequestSuccess, setDemoRequestSuccess] = useState(false);
  const navigate = useNavigate();

  const steps = ['School Code', 'School Information', 'Admin Details', 'Verification'];

  // Form hooks for each step
  const schoolCodeForm = useForm<SchoolCodeData>({
    resolver: yupResolver(schoolCodeSchema),
  });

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
      const isValid = await schoolCodeForm.trigger();
      if (isValid) {
        // Simulate school code validation
        const schoolCode = schoolCodeForm.getValues('schoolCode');
        if (schoolCode === 'DEMO123' || schoolCode === 'TEST456') {
          setActiveStep(1);
        } else {
          setError('Invalid school code. Please use DEMO123 or TEST456 for demo.');
        }
      }
    } else if (activeStep === 1) {
      const isValid = await schoolForm.trigger();
      if (isValid) {
        setActiveStep(2);
      }
    } else if (activeStep === 2) {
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

  const renderSchoolCodeForm = () => (
    <Box component="form" onSubmit={schoolCodeForm.handleSubmit(handleNext)}>
      <Box sx={{ textAlign: 'center', mb: 4 }}>
        <Typography variant="h6" gutterBottom fontWeight="bold" color="primary">
          Enter Your School Code
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
          Please enter the school code provided to you to begin the registration process.
        </Typography>
      </Box>
      
      <Controller
        name="schoolCode"
        control={schoolCodeForm.control}
        render={({ field, fieldState }) => (
          <TextField
            {...field}
            fullWidth
            label="School Code"
            placeholder="Enter your school code"
            error={!!fieldState.error}
            helperText={fieldState.error?.message || "Demo codes: DEMO123 or TEST456"}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <School color="action" />
                </InputAdornment>
              ),
            }}
            sx={{ mb: 3 }}
          />
        )}
      />
      
      <Box sx={{ textAlign: 'center' }}>
        <Typography variant="caption" color="text.secondary">
          Don't have a school code?{' '}
          <Link 
            component="button"
            onClick={() => setDemoRequestDialogOpen(true)}
            sx={{ textDecoration: 'none', color: 'primary.main', cursor: 'pointer' }}
          >
            Request a demo code here
          </Link>
        </Typography>
      </Box>
    </Box>
  );

  const renderSchoolForm = () => (
    <Box component="form" onSubmit={schoolForm.handleSubmit(handleNext)}>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3, width: '100%' }}>
        <Controller
          name="schoolName"
          control={schoolForm.control}
          render={({ field, fieldState }) => (
            <TextField
              {...field}
              fullWidth
              label="School Name"
              placeholder="Enter your school name (e.g., Greenwood High School)"
              error={!!fieldState.error}
              helperText={fieldState.error?.message || "Enter the official name of your educational institution"}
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
        
        <Controller
          name="address"
          control={schoolForm.control}
          render={({ field, fieldState }) => (
            <TextField
              {...field}
              fullWidth
              label="Address"
              placeholder="Enter complete school address"
              multiline
              rows={3}
              error={!!fieldState.error}
              helperText={fieldState.error?.message || "Include street address, city, state, and postal code"}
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
        
        <Box sx={{ 
          display: 'flex', 
          flexDirection: { xs: 'column', md: 'row' }, 
          gap: 3,
          width: '100%'
        }}>
          <Controller
            name="phone"
            control={schoolForm.control}
            render={({ field, fieldState }) => (
              <TextField
                {...field}
                fullWidth
                label="Phone Number"
                placeholder="+1 (555) 123-4567"
                error={!!fieldState.error}
                helperText={fieldState.error?.message || "Main contact number for the school"}
                sx={{ flex: 1 }}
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
          
          <Controller
            name="email"
            control={schoolForm.control}
            render={({ field, fieldState }) => (
              <TextField
                {...field}
                fullWidth
                label="Email Address"
                type="email"
                placeholder="admin@schoolname.edu"
                error={!!fieldState.error}
                helperText={fieldState.error?.message || "Primary email address for school communications"}
                sx={{ flex: 1 }}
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
        </Box>
        
        <Controller
          name="affiliationBoard"
          control={schoolForm.control}
          render={({ field, fieldState }) => (
            <TextField
              {...field}
              fullWidth
              label="Affiliation Board"
              placeholder="e.g., CBSE, ICSE, State Board, International Baccalaureate"
              error={!!fieldState.error}
              helperText={fieldState.error?.message || "Educational board your school is affiliated with"}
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
      </Box>
    </Box>
  );

  const renderAdminForm = () => (
    <Box component="form" onSubmit={adminForm.handleSubmit(handleNext)}>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3 }}>
          <Controller
            name="firstName"
            control={adminForm.control}
            render={({ field, fieldState }) => (
              <TextField
                {...field}
                fullWidth
                label="First Name"
                placeholder="Enter your first name"
                error={!!fieldState.error}
                helperText={fieldState.error?.message || "Enter the administrator's first name"}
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
          
          <Controller
            name="lastName"
            control={adminForm.control}
            render={({ field, fieldState }) => (
              <TextField
                {...field}
                fullWidth
                label="Last Name"
                placeholder="Enter your last name"
                error={!!fieldState.error}
                helperText={fieldState.error?.message || "Enter the administrator's last name"}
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
        </Box>
        
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3 }}>
          <Controller
            name="email"
            control={adminForm.control}
            render={({ field, fieldState }) => (
              <TextField
                {...field}
                fullWidth
                label="Email Address"
                type="email"
                placeholder="admin@schoolname.edu"
                error={!!fieldState.error}
                helperText={fieldState.error?.message || "This will be your login email address"}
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
          
          <Controller
            name="phone"
            control={adminForm.control}
            render={({ field, fieldState }) => (
              <TextField
                {...field}
                fullWidth
                label="Phone Number"
                placeholder="+1 (555) 123-4567"
                error={!!fieldState.error}
                helperText={fieldState.error?.message || "Contact number for account verification"}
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
        </Box>
        
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 3 }}>
          <Controller
            name="password"
            control={adminForm.control}
            render={({ field, fieldState }) => (
              <TextField
                {...field}
                fullWidth
                label="Password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Create a strong password"
                error={!!fieldState.error}
                helperText={fieldState.error?.message || "Minimum 8 characters with letters and numbers"}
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
          
          <Controller
            name="confirmPassword"
            control={adminForm.control}
            render={({ field, fieldState }) => (
              <TextField
                {...field}
                fullWidth
                label="Confirm Password"
                type={showConfirmPassword ? 'text' : 'password'}
                placeholder="Re-enter your password"
                error={!!fieldState.error}
                helperText={fieldState.error?.message || "Must match the password above"}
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
        </Box>
      </Box>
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
            {activeStep === 0 && renderSchoolCodeForm()}
            {activeStep === 1 && renderSchoolForm()}
            {activeStep === 2 && renderAdminForm()}
            {activeStep === 3 && renderVerificationStep()}
          </Box>

          {/* Navigation Buttons */}
          {activeStep < 3 && (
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

      {/* Demo Request Dialog */}
      <Dialog
        open={demoRequestDialogOpen}
        onClose={() => !loading && setDemoRequestDialogOpen(false)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <VidyaHiveLogo 
              size="small" 
              variant="icon" 
              color="primary"
            />
            <Typography variant="h6" fontWeight="bold">
              Request Demo Access
            </Typography>
          </Box>
        </DialogTitle>
        <DialogContent>
          {!demoRequestSuccess ? (
            <>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                Fill out the form below to request a demo code for your school. We'll get back to you within 24 hours.
              </Typography>
              
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <TextField
                  fullWidth
                  label="School Name"
                  placeholder="Enter your school name"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <School color="action" />
                      </InputAdornment>
                    ),
                  }}
                />
                
                <TextField
                  fullWidth
                  label="Contact Person"
                  placeholder="Your name"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Person color="action" />
                      </InputAdornment>
                    ),
                  }}
                />
                
                <TextField
                  fullWidth
                  label="Email Address"
                  type="email"
                  placeholder="your.email@school.com"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Email color="action" />
                      </InputAdornment>
                    ),
                  }}
                />
                
                <TextField
                  fullWidth
                  label="Phone Number"
                  placeholder="+1 (555) 123-4567"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <Phone color="action" />
                      </InputAdornment>
                    ),
                  }}
                />
                
                <TextField
                  fullWidth
                  label="Number of Students"
                  placeholder="e.g., 500"
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <School color="action" />
                      </InputAdornment>
                    ),
                  }}
                />
                
                <TextField
                  fullWidth
                  label="Additional Notes"
                  multiline
                  rows={3}
                  placeholder="Tell us about your school and what you're looking for..."
                />
              </Box>
            </>
          ) : (
            <Box sx={{ textAlign: 'center', py: 2 }}>
              <VidyaHiveLogo 
                size="large" 
                variant="full" 
                color="primary"
                sx={{ mb: 2 }}
              />
              <Typography variant="h6" gutterBottom fontWeight="bold">
                Request Submitted!
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Thank you for your interest in VidyaHive. We've received your demo request and will contact you within 24 hours.
              </Typography>
              <Typography variant="body2" color="text.secondary">
                In the meantime, you can use our demo codes: <strong>DEMO123</strong> or <strong>TEST456</strong>
              </Typography>
            </Box>
          )}
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          {!demoRequestSuccess ? (
            <>
              <Button
                onClick={() => setDemoRequestDialogOpen(false)}
                disabled={loading}
                variant="outlined"
              >
                Cancel
              </Button>
              <Button
                onClick={() => {
                  setLoading(true);
                  // Simulate API call
                  setTimeout(() => {
                    setDemoRequestSuccess(true);
                    setLoading(false);
                  }, 2000);
                }}
                variant="contained"
                disabled={loading}
              >
                {loading ? 'Submitting...' : 'Submit Request'}
              </Button>
            </>
          ) : (
            <Button
              onClick={() => {
                setDemoRequestDialogOpen(false);
                setDemoRequestSuccess(false);
              }}
              variant="contained"
            >
              Close
            </Button>
          )}
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default OnboardingForm; 