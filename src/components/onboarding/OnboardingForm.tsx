import React, { useState } from 'react';
import {
  Box,
  Card,
  Container,
  Typography,
  TextField,
  Button,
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
import { ThemeProvider } from '@mui/material/styles';
import {
  School,
  Person,
  Email,
  Phone,
  LocationOn,
  Business,
  Lock,
  Visibility,
  VisibilityOff,
  CheckCircle,
  CheckCircleOutline,
  RadioButtonChecked,
  RadioButtonUnchecked,
  ArrowForward,
  ArrowBack,
  Close,
} from '@mui/icons-material';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useNavigate } from 'react-router-dom';
import VidyaHiveLogo from '../common/VidyaHiveLogo';
import PasswordRequirements from '../common/PasswordRequirements';
import { isPasswordValid } from '../../utils/validation';
import { theme } from '../../theme/theme';
import { useAuth } from '../../contexts/AuthContext';
import { UserRole } from '../../types';
import { BRAND } from '../../config/brandColors';

const NAVY = BRAND.navy;
const BLUE = BRAND.blue;
const GOLD = BRAND.goldBright;
const HERO_GRADIENT = `linear-gradient(160deg, ${NAVY} 0%, ${BLUE} 100%)`;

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
  password: yup
    .string()
    .required('Password is required')
    .test('password-policy', 'Password does not meet all the requirements below', (v) => isPasswordValid(v ?? '')),
  confirmPassword: yup.string().oneOf([yup.ref('password')], 'Passwords must match').required('Confirm password is required'),
}).required();

const otpSchema = yup.object({
  otp: yup.string().length(6, 'OTP must be 6 digits').required('OTP is required'),
}).required();

interface SchoolCodeData { schoolCode: string; }
interface SchoolData { schoolName: string; address: string; phone: string; email: string; affiliationBoard: string; }
interface AdminData { firstName: string; lastName: string; email: string; phone: string; password: string; confirmPassword: string; }
interface OtpData { otp: string; }

const steps = [
  { label: 'School Code', title: 'Enter your school code', subtitle: 'Use the code provided to you to begin registration.' },
  { label: 'School Information', title: 'Tell us about your school', subtitle: 'Basic details so we can set up your institution.' },
  { label: 'Admin Details', title: 'Create the admin account', subtitle: 'This will be your login to manage the platform.' },
  { label: 'Verification', title: 'All set', subtitle: 'Your school is ready to go.' },
];

const OnboardingFormInner: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [otpDialogOpen, setOtpDialogOpen] = useState(false);
  const [demoRequestDialogOpen, setDemoRequestDialogOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [demoRequestSuccess, setDemoRequestSuccess] = useState(false);
  const [verified, setVerified] = useState(false);
  const navigate = useNavigate();
  const { register } = useAuth();

  const schoolCodeForm = useForm<SchoolCodeData>({ resolver: yupResolver(schoolCodeSchema) });
  const schoolForm = useForm<SchoolData>({ resolver: yupResolver(schoolSchema) });
  const adminForm = useForm<AdminData>({ resolver: yupResolver(adminSchema) });
  const otpForm = useForm<OtpData>({ resolver: yupResolver(otpSchema) });

  const handleNext = async () => {
    setError('');
    if (activeStep === 0) {
      const isValid = await schoolCodeForm.trigger();
      if (isValid) {
        const schoolCode = schoolCodeForm.getValues('schoolCode');
        if (schoolCode === 'DEMO123' || schoolCode === 'TEST456') {
          setActiveStep(1);
        } else {
          setError('Invalid school code. Please use DEMO123 or TEST456 for demo.');
        }
      }
    } else if (activeStep === 1) {
      const isValid = await schoolForm.trigger();
      if (isValid) setActiveStep(2);
    } else if (activeStep === 2) {
      const isValid = await adminForm.trigger();
      if (isValid) setOtpDialogOpen(true);
    }
  };

  const handleBack = () => setActiveStep((prev) => prev - 1);

  const handleOtpSubmit = async (data: OtpData) => {
    setLoading(true);
    setError('');
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      if (data.otp === '123456') {
        // Create the school-admin account so the credentials just entered can
        // actually be used to log in (previously the wizard discarded them).
        const admin = adminForm.getValues();
        const result = await register({
          email: admin.email,
          password: admin.password,
          firstName: admin.firstName,
          lastName: admin.lastName,
          role: UserRole.ADMIN,
          phone: admin.phone,
        });
        if (!result.success) {
          setError(result.error || 'Could not create your account. Please try again.');
          return;
        }
        setOtpDialogOpen(false);
        otpForm.reset();
        setVerified(true); // mark verification complete
        setActiveStep(3); // show the completion screen
      } else {
        setError('Invalid OTP. Please try again.');
      }
    } catch {
      setError('Verification failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const resendOtp = async () => {
    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
    } catch {
      setError('Failed to send OTP. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const adornment = (icon: React.ReactNode) => ({
    startAdornment: <InputAdornment position="start">{icon}</InputAdornment>,
  });

  const renderSchoolCodeForm = () => (
    <Box component="form" onSubmit={schoolCodeForm.handleSubmit(handleNext)}>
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
            helperText={fieldState.error?.message || 'Demo codes: DEMO123 or TEST456'}
            InputProps={adornment(<School color="action" />)}
            sx={{ mb: 2 }}
          />
        )}
      />
      <Typography variant="body2" color="text.secondary">
        Don't have a school code?{' '}
        <Link component="button" type="button" onClick={() => setDemoRequestDialogOpen(true)} sx={{ fontWeight: 600 }}>
          Request a demo code
        </Link>
      </Typography>
    </Box>
  );

  const renderSchoolForm = () => (
    <Box component="form" onSubmit={schoolForm.handleSubmit(handleNext)} sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
      <Controller name="schoolName" control={schoolForm.control} render={({ field, fieldState }) => (
        <TextField {...field} fullWidth label="School Name" placeholder="Sunrise Public School School" error={!!fieldState.error} helperText={fieldState.error?.message} InputProps={adornment(<School color="action" />)} />
      )} />
      <Controller name="address" control={schoolForm.control} render={({ field, fieldState }) => (
        <TextField {...field} fullWidth label="Address" placeholder="Street, city, state, postal code" multiline rows={2} error={!!fieldState.error} helperText={fieldState.error?.message} InputProps={adornment(<LocationOn color="action" />)} />
      )} />
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2.5 }}>
        <Controller name="phone" control={schoolForm.control} render={({ field, fieldState }) => (
          <TextField {...field} fullWidth label="Phone Number" placeholder="+91 98765 43210" error={!!fieldState.error} helperText={fieldState.error?.message} InputProps={adornment(<Phone color="action" />)} />
        )} />
        <Controller name="email" control={schoolForm.control} render={({ field, fieldState }) => (
          <TextField {...field} fullWidth label="Email Address" type="email" placeholder="admin@school.edu" error={!!fieldState.error} helperText={fieldState.error?.message} InputProps={adornment(<Email color="action" />)} />
        )} />
      </Box>
      <Controller name="affiliationBoard" control={schoolForm.control} render={({ field, fieldState }) => (
        <TextField {...field} fullWidth label="Affiliation Board" placeholder="CBSE, ICSE, State Board, IB…" error={!!fieldState.error} helperText={fieldState.error?.message} InputProps={adornment(<Business color="action" />)} />
      )} />
    </Box>
  );

  const renderAdminForm = () => (
    <Box component="form" onSubmit={adminForm.handleSubmit(handleNext)} sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2.5 }}>
        <Controller name="firstName" control={adminForm.control} render={({ field, fieldState }) => (
          <TextField {...field} fullWidth label="First Name" placeholder="Jane" error={!!fieldState.error} helperText={fieldState.error?.message} InputProps={adornment(<Person color="action" />)} />
        )} />
        <Controller name="lastName" control={adminForm.control} render={({ field, fieldState }) => (
          <TextField {...field} fullWidth label="Last Name" placeholder="Doe" error={!!fieldState.error} helperText={fieldState.error?.message} InputProps={adornment(<Person color="action" />)} />
        )} />
      </Box>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2.5 }}>
        <Controller name="email" control={adminForm.control} render={({ field, fieldState }) => (
          <TextField {...field} fullWidth label="Email Address" type="email" placeholder="jane@school.edu" error={!!fieldState.error} helperText={fieldState.error?.message || 'This will be your login email'} InputProps={adornment(<Email color="action" />)} />
        )} />
        <Controller name="phone" control={adminForm.control} render={({ field, fieldState }) => (
          <TextField {...field} fullWidth label="Phone Number" placeholder="+91 98765 43210" error={!!fieldState.error} helperText={fieldState.error?.message} InputProps={adornment(<Phone color="action" />)} />
        )} />
      </Box>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2.5 }}>
        <Controller name="password" control={adminForm.control} render={({ field, fieldState }) => (
          <TextField {...field} fullWidth label="Password" type={showPassword ? 'text' : 'password'} placeholder="Create a strong password" error={!!fieldState.error} helperText={fieldState.error?.message} InputProps={{
            ...adornment(<Lock color="action" />),
            endAdornment: (
              <InputAdornment position="end">
                <IconButton onClick={() => setShowPassword((s) => !s)} edge="end" size="small">
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            ),
          }} />
        )} />
        <Controller name="confirmPassword" control={adminForm.control} render={({ field, fieldState }) => (
          <TextField {...field} fullWidth label="Confirm Password" type={showConfirmPassword ? 'text' : 'password'} placeholder="Re-enter your password" error={!!fieldState.error} helperText={fieldState.error?.message} InputProps={{
            ...adornment(<Lock color="action" />),
            endAdornment: (
              <InputAdornment position="end">
                <IconButton onClick={() => setShowConfirmPassword((s) => !s)} edge="end" size="small">
                  {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            ),
          }} />
        )} />
      </Box>
      <PasswordRequirements value={adminForm.watch('password') || ''} />
    </Box>
  );

  const renderVerificationStep = () => (
    <Box sx={{ textAlign: 'center', py: { xs: 2, md: 5 } }}>
      <CheckCircle sx={{ fontSize: 72, color: 'success.main', mb: 2 }} />
      <Typography variant="h4" gutterBottom>Setup complete!</Typography>
      <Typography variant="body1" sx={{ mb: 4, maxWidth: 420, mx: 'auto' }}>
        Your school has been registered and your admin account is ready. You're signed in — head to your dashboard to get started.
      </Typography>
      <Button variant="contained" size="large" onClick={() => navigate('/dashboard')} endIcon={<ArrowForward />}>
        Go to Dashboard
      </Button>
    </Box>
  );

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'grey.50', display: 'flex', alignItems: 'center', justifyContent: 'center', py: { xs: 0, md: 5 }, px: { xs: 0, md: 2 } }}>
      <Container maxWidth="lg" disableGutters sx={{ px: { xs: 0, md: 2 } }}>
        <Card sx={{ position: 'relative', overflow: 'hidden', display: 'grid', gridTemplateColumns: { xs: '1fr', md: '360px 1fr' }, minHeight: { xs: '100vh', md: 620 }, borderRadius: { xs: 0, md: 4 } }}>
          {/* Close — back to homepage */}
          <IconButton
            onClick={() => navigate('/')}
            aria-label="Close and return to homepage"
            sx={{
              position: 'absolute',
              top: 12,
              right: 12,
              zIndex: 2,
              color: { xs: 'text.secondary', md: '#fff' },
              bgcolor: { xs: 'action.hover', md: 'rgba(255,255,255,0.12)' },
              '&:hover': { bgcolor: { xs: 'action.selected', md: 'rgba(255,255,255,0.24)' } },
            }}
          >
            <Close />
          </IconButton>
          {/* Brand / progress panel */}
          <Box sx={{ display: { xs: 'none', md: 'flex' }, flexDirection: 'column', p: 4, color: '#fff', background: HERO_GRADIENT, position: 'relative' }}>
            <Box
              onClick={() => navigate('/')}
              sx={{ cursor: 'pointer', display: 'inline-flex', alignSelf: 'flex-start' }}
              role="link"
              aria-label="Go to homepage"
            >
              <VidyaHiveLogo variant="full" size="medium" color="white" />
            </Box>
            <Box sx={{ mt: 5 }}>
              <Typography variant="h5" sx={{ color: '#fff', mb: 1 }}>Set up your school in minutes</Typography>
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.75)' }}>
                A guided setup to get your institution onto VidyaHive.
              </Typography>
            </Box>

            <Box sx={{ mt: 5, display: 'flex', flexDirection: 'column', gap: 2.5 }}>
              {steps.map((s, i) => {
                // The final "Verification" step is completed once OTP succeeds.
                const done = i < activeStep || (verified && i === steps.length - 1);
                const active = i === activeStep && !done;
                return (
                  <Box key={s.label} sx={{ display: 'flex', alignItems: 'center', gap: 1.5, opacity: done || active ? 1 : 0.5 }}>
                    <Box sx={{ color: done ? GOLD : active ? '#fff' : 'rgba(255,255,255,0.6)', display: 'flex' }}>
                      {done ? <CheckCircleOutline /> : active ? <RadioButtonChecked /> : <RadioButtonUnchecked />}
                    </Box>
                    <Box>
                      <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)', display: 'block', lineHeight: 1 }}>
                        Step {i + 1}
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#fff', fontWeight: active ? 700 : 500 }}>
                        {s.label}
                      </Typography>
                    </Box>
                  </Box>
                );
              })}
            </Box>

            <Box sx={{ mt: 'auto', pt: 4 }}>
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
                Already registered?{' '}
                <Link component="button" type="button" onClick={() => navigate('/login')} sx={{ color: GOLD, fontWeight: 600 }}>
                  Log in
                </Link>
              </Typography>
            </Box>
          </Box>

          {/* Form panel */}
          <Box sx={{ p: { xs: 3, md: 5 }, display: 'flex', flexDirection: 'column' }}>
            {/* Mobile header */}
            <Box sx={{ display: { xs: 'block', md: 'none' }, mb: 3 }}>
              <Box
                onClick={() => navigate('/')}
                sx={{ cursor: 'pointer', display: 'inline-flex' }}
                role="link"
                aria-label="Go to homepage"
              >
                <VidyaHiveLogo variant="full" size="medium" color="primary" />
              </Box>
            </Box>

            {/* Mobile progress */}
            <Box sx={{ display: { xs: 'block', md: 'none' }, mb: 3 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="caption" sx={{ fontWeight: 600 }}>Step {Math.min(activeStep + 1, steps.length)} of {steps.length}</Typography>
                <Typography variant="caption" color="text.secondary">{steps[activeStep].label}</Typography>
              </Box>
              <LinearProgress variant="determinate" value={((activeStep + 1) / steps.length) * 100} sx={{ height: 6, borderRadius: 3 }} />
            </Box>

            <Box sx={{ mb: 3 }}>
              <Typography variant="h4" gutterBottom>{steps[activeStep].title}</Typography>
              <Typography variant="body1">{steps[activeStep].subtitle}</Typography>
            </Box>

            {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

            <Box sx={{ flexGrow: 1 }}>
              {activeStep === 0 && renderSchoolCodeForm()}
              {activeStep === 1 && renderSchoolForm()}
              {activeStep === 2 && renderAdminForm()}
              {activeStep === 3 && renderVerificationStep()}
            </Box>

            {activeStep < 3 && (
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
                <Button variant="text" disabled={activeStep === 0} onClick={handleBack} startIcon={<ArrowBack />}>
                  Back
                </Button>
                <Button variant="contained" onClick={handleNext} endIcon={<ArrowForward />} disabled={loading}>
                  {activeStep === 2 ? 'Verify & Complete' : 'Continue'}
                </Button>
              </Box>
            )}
          </Box>
        </Card>
      </Container>

      {/* OTP Verification Dialog */}
      <Dialog open={otpDialogOpen} onClose={() => !loading && setOtpDialogOpen(false)} maxWidth="xs" fullWidth>
        <DialogTitle>Verify your account</DialogTitle>
        <DialogContent>
          <Typography variant="body2" sx={{ mb: 3 }}>
            We've sent a 6-digit verification code to your email and phone. Enter it below to continue.
          </Typography>
          <Box component="form" onSubmit={otpForm.handleSubmit(handleOtpSubmit)}>
            <Controller name="otp" control={otpForm.control} render={({ field, fieldState }) => (
              <TextField {...field} fullWidth label="Verification code" placeholder="123456" error={!!fieldState.error} helperText={fieldState.error?.message || 'Demo code: 123456'} inputProps={{ inputMode: 'numeric', maxLength: 6 }} />
            )} />
          </Box>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          <Button onClick={resendOtp} disabled={loading} variant="text">Resend code</Button>
          <Button onClick={otpForm.handleSubmit(handleOtpSubmit)} variant="contained" disabled={loading}>
            {loading ? 'Verifying…' : 'Verify'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Demo Request Dialog */}
      <Dialog open={demoRequestDialogOpen} onClose={() => !loading && setDemoRequestDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <VidyaHiveLogo size="small" variant="icon" color="primary" />
            Request demo access
          </Box>
        </DialogTitle>
        <DialogContent>
          {!demoRequestSuccess ? (
            <>
              <Typography variant="body2" sx={{ mb: 3 }}>
                Fill out the form below and we'll send a demo code within 24 hours.
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <TextField fullWidth label="School Name" placeholder="Enter your school name" InputProps={adornment(<School color="action" />)} />
                <TextField fullWidth label="Contact Person" placeholder="Your name" InputProps={adornment(<Person color="action" />)} />
                <TextField fullWidth label="Email Address" type="email" placeholder="you@school.com" InputProps={adornment(<Email color="action" />)} />
                <TextField fullWidth label="Phone Number" placeholder="+91 98765 43210" InputProps={adornment(<Phone color="action" />)} />
                <TextField fullWidth label="Number of Students" placeholder="e.g., 500" InputProps={adornment(<School color="action" />)} />
                <TextField fullWidth label="Additional Notes" multiline rows={3} placeholder="Tell us what you're looking for…" />
              </Box>
            </>
          ) : (
            <Box sx={{ textAlign: 'center', py: 2 }}>
              <CheckCircle sx={{ fontSize: 56, color: 'success.main', mb: 2 }} />
              <Typography variant="h6" gutterBottom>Request submitted!</Typography>
              <Typography variant="body2" sx={{ mb: 2 }}>
                Thanks for your interest in VidyaHive. We'll contact you within 24 hours.
              </Typography>
              <Typography variant="body2">
                In the meantime, try our demo codes: <strong>DEMO123</strong> or <strong>TEST456</strong>
              </Typography>
            </Box>
          )}
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5 }}>
          {!demoRequestSuccess ? (
            <>
              <Button onClick={() => setDemoRequestDialogOpen(false)} disabled={loading} variant="text">Cancel</Button>
              <Button
                onClick={() => {
                  setLoading(true);
                  setTimeout(() => {
                    setDemoRequestSuccess(true);
                    setLoading(false);
                  }, 1500);
                }}
                variant="contained"
                disabled={loading}
              >
                {loading ? 'Submitting…' : 'Submit Request'}
              </Button>
            </>
          ) : (
            <Button onClick={() => { setDemoRequestDialogOpen(false); setDemoRequestSuccess(false); }} variant="contained">
              Close
            </Button>
          )}
        </DialogActions>
      </Dialog>
    </Box>
  );
};

const OnboardingForm: React.FC = () => (
  <ThemeProvider theme={theme}>
    <OnboardingFormInner />
  </ThemeProvider>
);

export default OnboardingForm;
