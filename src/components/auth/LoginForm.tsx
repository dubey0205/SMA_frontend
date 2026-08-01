import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  Alert,
  InputAdornment,
  IconButton,
  Link,
  CircularProgress,
  Stack,
} from '@mui/material';
import {
  Visibility,
  VisibilityOff,
  Email,
  Lock,
  BoltRounded,
  AccountTreeRounded,
  TimelineRounded,
} from '@mui/icons-material';
import VidyaHiveLogo from '../common/VidyaHiveLogo';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useAuth } from '../../contexts/AuthContext';
import { Link as RouterLink } from 'react-router-dom';

const schema = yup.object({
  email: yup.string().email('Invalid email address').required('Email is required'),
  password: yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
}).required();

interface LoginFormData {
  email: string;
  password: string;
}

// What the brand panel promises — the product thesis in three lines.
const VALUE_PROPS = [
  { icon: <BoltRounded />, title: 'Attention first', body: 'See exactly what needs a decision — before you go looking.' },
  { icon: <AccountTreeRounded />, title: 'Guided workflows', body: 'Admissions run as one guided flow, never scattered forms.' },
  { icon: <TimelineRounded />, title: 'Every action, on a timeline', body: 'Nothing happens silently — every step is recorded.' },
];

// Demo accounts: one click fills the form and signs in (password is never shown).
// Principal leads — this is who the product is built to serve.
const demoAccounts: Array<{ role: string; email: string; hint: string }> = [
  { role: 'Principal', email: 'principal@school.com', hint: 'What needs my attention today' },
  { role: 'Admin', email: 'admin@school.com', hint: 'Run the school' },
  { role: 'Teacher', email: 'teacher@school.com', hint: 'Classroom & assessments' },
  { role: 'Accountant', email: 'accountant@school.com', hint: 'Fees & collections' },
  { role: 'Librarian', email: 'librarian@school.com', hint: 'Library operations' },
  { role: 'Parent', email: 'parent@school.com', hint: 'My child at school' },
  { role: 'Student', email: 'student@school.com', hint: 'My learning' },
];

const LoginForm: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const { login, loading } = useAuth();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data: LoginFormData) => {
    setError('');
    const result = await login(data.email, data.password);
    if (!result.success) {
      setError(result.error || 'Invalid email or password');
    }
  };

  const quickLogin = async (email: string) => {
    setError('');
    setValue('email', email);
    setValue('password', 'password');
    const result = await login(email, 'password');
    if (!result.success) {
      setError(result.error || 'Invalid email or password');
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', bgcolor: 'background.default' }}>
      {/* Brand panel — the product thesis. Hidden on small screens. */}
      <Box
        sx={{
          display: { xs: 'none', md: 'flex' },
          flexDirection: 'column',
          justifyContent: 'space-between',
          width: '44%',
          maxWidth: 560,
          p: 6,
          color: '#fff',
          background: (t) => `linear-gradient(160deg, ${t.palette.primary.dark} 0%, ${t.palette.primary.main} 100%)`,
        }}
      >
        <VidyaHiveLogo size="large" variant="full" color="white" />

        <Box sx={{ my: 'auto', py: 6 }}>
          <Typography variant="h3" sx={{ color: '#fff', fontWeight: 700, mb: 1.5, letterSpacing: '-0.02em' }}>
            The School Operating System
          </Typography>
          <Typography variant="body1" sx={{ color: 'rgba(255,255,255,0.82)', mb: 5, maxWidth: 420 }}>
            Not another ERP of disconnected screens. Vidya Hive runs your school as workflows —
            and surfaces the decisions that need you.
          </Typography>

          <Stack spacing={3}>
            {VALUE_PROPS.map((v) => (
              <Stack key={v.title} direction="row" spacing={2} alignItems="flex-start">
                <Box
                  sx={{
                    width: 40, height: 40, flexShrink: 0, borderRadius: 2,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    bgcolor: 'rgba(255,255,255,0.14)', color: '#fff',
                  }}
                >
                  {v.icon}
                </Box>
                <Box>
                  <Typography sx={{ color: '#fff', fontWeight: 600 }}>{v.title}</Typography>
                  <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.75)' }}>{v.body}</Typography>
                </Box>
              </Stack>
            ))}
          </Stack>
        </Box>

        <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.6)' }}>
          Vidya Hive · Prototype
        </Typography>
      </Box>

      {/* Sign-in panel */}
      <Box
        sx={{
          flexGrow: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          p: { xs: 2, sm: 4 },
        }}
      >
        <Card sx={{ width: '100%', maxWidth: 440 }}>
          <CardContent sx={{ p: { xs: 3, sm: 5 } }}>
            {/* Logo only shows here on small screens (brand panel is hidden there) */}
            <Box sx={{ display: { xs: 'flex', md: 'none' }, justifyContent: 'center', mb: 3 }}>
              <VidyaHiveLogo size="large" variant="full" color="primary" />
            </Box>

            <Typography variant="h4" component="h1" sx={{ fontWeight: 700, mb: 0.5 }}>
              Sign in
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Welcome back to Vidya Hive.
            </Typography>

            {error && (
              <Alert severity="error" sx={{ mb: 2 }}>
                {error}
              </Alert>
            )}

            <form onSubmit={handleSubmit(onSubmit)}>
              <TextField
                {...register('email')}
                fullWidth
                label="Email address"
                type="email"
                margin="normal"
                error={!!errors.email}
                helperText={errors.email?.message}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Email fontSize="small" sx={{ color: 'text.secondary' }} />
                    </InputAdornment>
                  ),
                }}
              />

              <TextField
                {...register('password')}
                fullWidth
                label="Password"
                type={showPassword ? 'text' : 'password'}
                margin="normal"
                error={!!errors.password}
                helperText={errors.password?.message}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Lock fontSize="small" sx={{ color: 'text.secondary' }} />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={() => setShowPassword(!showPassword)} edge="end" size="small">
                        {showPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />

              <Button
                type="submit"
                fullWidth
                variant="contained"
                size="large"
                disabled={loading}
                sx={{ mt: 3, mb: 2, py: 1.25 }}
              >
                {loading ? <CircularProgress size={22} color="inherit" /> : 'Sign in'}
              </Button>

              <Stack direction="row" justifyContent="space-between" alignItems="center">
                <Link component={RouterLink} to="/forgot-password" variant="body2" color="primary" underline="hover">
                  Forgot password?
                </Link>
                <Typography variant="body2" color="text.secondary">
                  New here?{' '}
                  <Link component={RouterLink} to="/onboarding" color="primary" underline="hover" sx={{ fontWeight: 600 }}>
                    Request access
                  </Link>
                </Typography>
              </Stack>
            </form>

            {/* Demo affordance — reframed for principals, Principal first. */}
            <Box sx={{ mt: 4, pt: 3, borderTop: (t) => `1px solid ${t.palette.divider}` }}>
              <Typography variant="subtitle2" sx={{ mb: 1.5 }}>
                Explore Vidya Hive as…
              </Typography>
              <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 1 }}>
                {demoAccounts.map((acc) => (
                  <Button
                    key={acc.email}
                    variant="outlined"
                    disabled={loading}
                    onClick={() => quickLogin(acc.email)}
                    sx={{ justifyContent: 'flex-start', textAlign: 'left', px: 1.5, py: 1 }}
                  >
                    <Box sx={{ minWidth: 0 }}>
                      <Typography variant="body2" sx={{ fontWeight: 600, color: 'inherit', lineHeight: 1.3 }}>
                        {acc.role}
                      </Typography>
                      <Typography variant="caption" color="text.secondary" noWrap sx={{ display: 'block' }}>
                        {acc.hint}
                      </Typography>
                    </Box>
                  </Button>
                ))}
              </Box>
            </Box>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
};

export default LoginForm;
