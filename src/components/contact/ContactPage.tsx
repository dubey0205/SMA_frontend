import React, { useState } from 'react';
import {
  Box,
  Card,
  Container,
  Typography,
  TextField,
  Button,
  Alert,
  InputAdornment,
  IconButton,
  MenuItem,
  Stack,
} from '@mui/material';
import { ThemeProvider } from '@mui/material/styles';
import {
  Person,
  Email,
  Phone,
  Subject as PurposeIcon,
  ArrowForward,
  Close,
  CheckCircle,
  LocationOn,
  AccessTime,
} from '@mui/icons-material';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useNavigate } from 'react-router-dom';
import VidyaHiveLogo from '../common/VidyaHiveLogo';
import { theme } from '../../theme/theme';
import { BRAND } from '../../config/brandColors';

const NAVY = BRAND.navy;
const BLUE = BRAND.blue;
const GOLD = BRAND.goldBright;
const HERO_GRADIENT = `linear-gradient(160deg, ${NAVY} 0%, ${BLUE} 100%)`;

const purposes = [
  'General Enquiry',
  'Request a Demo',
  'Sales & Pricing',
  'Technical Support',
  'Partnership',
  'Other',
];

const contactSchema = yup.object({
  name: yup.string().required('Name is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  phone: yup.string().required('Phone number is required'),
  purpose: yup.string().required('Please select a purpose'),
  message: yup.string().default(''),
}).required();

interface ContactData {
  name: string;
  email: string;
  phone: string;
  purpose: string;
  message: string;
}

const ContactPageInner: React.FC = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const { control, handleSubmit } = useForm<ContactData>({
    resolver: yupResolver(contactSchema),
    defaultValues: { name: '', email: '', phone: '', purpose: '', message: '' },
  });

  const onSubmit = async () => {
    setError('');
    setLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1200));
      setSubmitted(true);
    } catch {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const adornment = (icon: React.ReactNode) => ({
    startAdornment: <InputAdornment position="start">{icon}</InputAdornment>,
  });

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'grey.50', display: 'flex', alignItems: 'center', justifyContent: 'center', py: { xs: 0, md: 5 }, px: { xs: 0, md: 2 } }}>
      <Container maxWidth="lg" disableGutters sx={{ px: { xs: 0, md: 2 } }}>
        <Card sx={{ position: 'relative', overflow: 'hidden', display: 'grid', gridTemplateColumns: { xs: '1fr', md: '380px 1fr' }, minHeight: { xs: '100vh', md: 600 }, borderRadius: { xs: 0, md: 4 } }}>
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

          {/* Brand / info panel */}
          <Box sx={{ display: { xs: 'none', md: 'flex' }, flexDirection: 'column', p: 4, color: '#fff', background: HERO_GRADIENT }}>
            <Box
              onClick={() => navigate('/')}
              sx={{ cursor: 'pointer', display: 'inline-flex', alignSelf: 'flex-start' }}
              role="link"
              aria-label="Go to homepage"
            >
              <VidyaHiveLogo variant="full" size="medium" color="white" />
            </Box>

            <Box sx={{ mt: 5 }}>
              <Typography variant="h5" sx={{ color: '#fff', mb: 1 }}>Get in touch</Typography>
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.75)' }}>
                Questions, demos or support — tell us how we can help and we'll get back within 24 hours.
              </Typography>
            </Box>

            <Stack spacing={2.5} sx={{ mt: 5 }}>
              <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'flex-start' }}>
                <Email sx={{ color: GOLD }} />
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.85)' }}>support@vidyahive.com</Typography>
              </Box>
              <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'flex-start' }}>
                <Phone sx={{ color: GOLD }} />
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.85)' }}>+91 20 4890 1234</Typography>
              </Box>
              <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'flex-start' }}>
                <LocationOn sx={{ color: GOLD }} />
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.85)' }}>
                  4th Floor, Trident Tower, Baner Road<br />Pune, Maharashtra 411045
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'flex-start' }}>
                <AccessTime sx={{ color: GOLD }} />
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.85)' }}>Mon–Fri: 8AM–6PM EST</Typography>
              </Box>
            </Stack>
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

            {submitted ? (
              <Box sx={{ textAlign: 'center', m: 'auto', py: 4 }}>
                <CheckCircle sx={{ fontSize: 72, color: 'success.main', mb: 2 }} />
                <Typography variant="h4" gutterBottom>Message sent!</Typography>
                <Typography variant="body1" sx={{ mb: 4, maxWidth: 420, mx: 'auto' }}>
                  Thanks for reaching out. Our team will get back to you within 24 hours.
                </Typography>
                <Button variant="contained" size="large" onClick={() => navigate('/')} endIcon={<ArrowForward />}>
                  Back to Home
                </Button>
              </Box>
            ) : (
              <>
                <Box sx={{ mb: 3 }}>
                  <Typography variant="h4" gutterBottom>Contact us</Typography>
                  <Typography variant="body1">Fill out the form and we'll be in touch shortly.</Typography>
                </Box>

                {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

                <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
                  <Controller name="name" control={control} render={({ field, fieldState }) => (
                    <TextField {...field} fullWidth label="Full Name" placeholder="Rahul Sharma" error={!!fieldState.error} helperText={fieldState.error?.message} InputProps={adornment(<Person color="action" />)} />
                  )} />
                  <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 2.5 }}>
                    <Controller name="email" control={control} render={({ field, fieldState }) => (
                      <TextField {...field} fullWidth label="Email Address" type="email" placeholder="jane@school.edu" error={!!fieldState.error} helperText={fieldState.error?.message} InputProps={adornment(<Email color="action" />)} />
                    )} />
                    <Controller name="phone" control={control} render={({ field, fieldState }) => (
                      <TextField {...field} fullWidth label="Phone Number" placeholder="+91 98765 43210" error={!!fieldState.error} helperText={fieldState.error?.message} InputProps={adornment(<Phone color="action" />)} />
                    )} />
                  </Box>
                  <Controller name="purpose" control={control} render={({ field, fieldState }) => (
                    <TextField {...field} select fullWidth label="Purpose" error={!!fieldState.error} helperText={fieldState.error?.message} InputProps={adornment(<PurposeIcon color="action" />)}>
                      {purposes.map((p) => (
                        <MenuItem key={p} value={p}>{p}</MenuItem>
                      ))}
                    </TextField>
                  )} />
                  <Controller name="message" control={control} render={({ field }) => (
                    <TextField {...field} fullWidth label="Message (optional)" placeholder="Tell us a bit more…" multiline rows={4} />
                  )} />
                  <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 1 }}>
                    <Button type="submit" variant="contained" size="large" endIcon={<ArrowForward />} disabled={loading}>
                      {loading ? 'Sending…' : 'Send Message'}
                    </Button>
                  </Box>
                </Box>
              </>
            )}
          </Box>
        </Card>
      </Container>
    </Box>
  );
};

const ContactPage: React.FC = () => (
  <ThemeProvider theme={theme}>
    <ContactPageInner />
  </ThemeProvider>
);

export default ContactPage;
