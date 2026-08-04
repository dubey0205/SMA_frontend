import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Card,
  Avatar,
  useMediaQuery,
  Dialog,
  DialogContent,
  IconButton,
  Stack,
  Divider,
  CircularProgress,
} from '@mui/material';
import { ThemeProvider } from '@mui/material/styles';
import {
  Close,
  Groups as Group,
  CheckCircle,
  Shield,
  PhoneIphone as Smartphone,
  SupportAgent as Headset,
  School as GraduationCap,
  AttachMoney as DollarSign,
  AssignmentTurnedIn as ClipboardCheck,
  Description as FileText,
  CalendarMonth as CalendarToday,
  AccountBalance,
  SupervisorAccount,
  Class,
  Subject,
  FamilyRestroom,
  School as StudentIcon,
  Engineering,
  PlayArrow,
  ArrowForward,
  FormatQuote,
  People,
  TrendingUp,
  Verified,
  Facebook,
  Twitter,
  LinkedIn,
  Instagram,
  Receipt,
  LibraryBooks,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import VidyaHiveLogo from '../common/VidyaHiveLogo';
import ScrollToTopButton from '../common/ScrollToTopButton';
import { useAuth } from '../../contexts/AuthContext';
import { theme } from '../../theme/theme';
import { BRAND } from '../../config/brandColors';
import { SCHOOL_STATS } from '../../config/demoSchool';
import { formatINRCompact } from '../../utils/format';

/** Maps a selected demo role to one of the seeded demo accounts. */
const ROLE_TO_DEMO_EMAIL: Record<string, string> = {
  'academic owner': 'admin@school.com',
  'other staff': 'admin@school.com',
  principal: 'principal@school.com',
  'class teacher': 'teacher@school.com',
  'subject teacher': 'teacher@school.com',
  accountant: 'accountant@school.com',
  librarian: 'librarian@school.com',
  parent: 'parent@school.com',
  student: 'student@school.com',
};

// Brand tokens
const NAVY = BRAND.navy;
const BLUE = BRAND.blue;
const GOLD = BRAND.goldBright;
const GOLD_DEEP = BRAND.gold;
const HERO_GRADIENT = `linear-gradient(135deg, ${NAVY} 0%, ${BLUE} 100%)`;

/** Subtle honeycomb motif used behind dark brand bands. */
const HexPattern: React.FC<{ opacity?: number }> = ({ opacity = 0.07 }) => (
  <Box
    aria-hidden
    sx={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none', opacity }}
  >
    <Box
      component="svg"
      viewBox="0 0 400 240"
      preserveAspectRatio="xMidYMid slice"
      sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
    >
      <defs>
        <pattern id="hexgrid" width="56" height="48" patternUnits="userSpaceOnUse" patternTransform="scale(1.4)">
          <path
            d="M28 2 L52 16 L52 44 L28 58 L4 44 L4 16 Z"
            fill="none"
            stroke={GOLD}
            strokeWidth="1.5"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#hexgrid)" />
    </Box>
  </Box>
);

const features = [
  { icon: <GraduationCap />, title: 'Admissions', description: 'Guide every enquiry from first conversation to confirmed seat — the whole journey on one timeline.' },
  { icon: <CalendarToday />, title: 'Daily Attendance', description: 'One register a day. The moment a child’s attendance slips, the right teacher is nudged to act.' },
  { icon: <DollarSign />, title: 'Fee Relationships', description: 'Not a collections ledger — a healthy financial conversation with every family, reminder to resolution.' },
  { icon: <Group />, title: 'Student Development', description: 'Spot the children who need support, agree a plan, and track real growth — never just marks.' },
  { icon: <ClipboardCheck />, title: 'Attention Center', description: 'Leadership by decision, not navigation: the Principal opens to exactly what needs them today.' },
  { icon: <FileText />, title: 'One Workflow Engine', description: 'Every action runs through a single auditable workflow — nothing silent, nothing lost.' },
];

const benefits = [
  { icon: <Shield />, title: 'Secure & Reliable', description: 'Enterprise-grade security with 99.9% uptime and automated backups.' },
  { icon: <Smartphone />, title: 'Works Everywhere', description: 'Responsive by design — full access from desktop, tablet and mobile.' },
  { icon: <Headset />, title: '24/7 Support', description: 'Round-the-clock help with a dedicated account manager for every school.' },
];

const stats = [
  { icon: <AccountBalance />, value: 'One', label: 'Operating System' },
  { icon: <People />, value: '4', label: 'Live workflows' },
  { icon: <TrendingUp />, value: '7', label: 'Roles, one platform' },
  { icon: <Verified />, value: '100%', label: 'Audited actions' },
];

const testimonials = [
  { name: 'Priya Sharma', title: 'Principal, Sunrise Public School', avatar: 'PS', quote: 'My mornings changed. I open Vidya Hive and it shows me exactly what needs a decision today — admissions, escalated fees, students who need support. Nothing slips.' },
  { name: 'Rahul Deshpande', title: 'Class Teacher, Green Valley International School', avatar: 'RD', quote: 'Attendance takes a minute, and when a child starts slipping the system flags it before I would have noticed. It feels like the school is watching out for every student.' },
  { name: 'Meera Krishnan', title: 'Administrator, Vidya Mandir Senior Secondary', avatar: 'MK', quote: 'Fees stopped being awkward. We reach families with the right nudge at the right time — reminder, follow-up, concession — as a relationship, not a demand.' },
];

const footerLinks = {
  Platform: ['Admissions', 'Daily Attendance', 'Fee Relationships', 'Student Development', 'Attention Center'],
  Support: ['Help Center', 'Documentation', 'Video Tutorials', 'Community Forum', 'Contact Support', 'System Status'],
};

const LandingPageInner: React.FC = () => {
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const navigate = useNavigate();
  const { login } = useAuth();
  const [roleModalOpen, setRoleModalOpen] = useState(false);
  const [signingInRole, setSigningInRole] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const roles = [
    { name: 'Academic Owner', icon: <AccountBalance sx={{ fontSize: 32 }} />, color: BLUE },
    { name: 'Principal', icon: <SupervisorAccount sx={{ fontSize: 32 }} />, color: '#0056B3' },
    { name: 'Class Teacher', icon: <Class sx={{ fontSize: 32 }} />, color: '#0077CC' },
    { name: 'Subject Teacher', icon: <Subject sx={{ fontSize: 32 }} />, color: '#475569' },
    { name: 'Accountant', icon: <Receipt sx={{ fontSize: 32 }} />, color: '#0F766E' },
    { name: 'Librarian', icon: <LibraryBooks sx={{ fontSize: 32 }} />, color: '#7C3AED' },
    { name: 'Parent', icon: <FamilyRestroom sx={{ fontSize: 32 }} />, color: '#0056B3' },
    { name: 'Student', icon: <StudentIcon sx={{ fontSize: 32 }} />, color: '#0077CC' },
    { name: 'Other Staff', icon: <Engineering sx={{ fontSize: 32 }} />, color: '#64748B' },
  ];

  const handleExistingUser = () => setRoleModalOpen(true);
  const handleNewSchool = () => navigate('/onboarding');
  const scrollToSection = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  const navSections = [
    { label: 'Features', onClick: () => scrollToSection('features') },
    { label: 'Why VidyaHive', onClick: () => scrollToSection('why') },
    { label: 'Contact', onClick: () => navigate('/contact') },
  ];

  const handleRoleSelect = async (role: string) => {
    const email = ROLE_TO_DEMO_EMAIL[role.toLowerCase()] ?? 'admin@school.com';
    setSigningInRole(role);
    const result = await login(email, 'password');
    setSigningInRole(null);
    if (result.success) {
      setRoleModalOpen(false);
      navigate('/dashboard');
    } else {
      toast.error(result.error || 'Could not sign in. Please try again.');
    }
  };

  return (
    <Box sx={{ bgcolor: 'background.default' }}>
      {/* ---------- Nav ---------- */}
      <Box
        sx={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1100,
          py: 1.5,
          transition: 'background-color .25s ease, box-shadow .25s ease',
          bgcolor: isScrolled ? 'rgba(255,255,255,0.92)' : 'transparent',
          backdropFilter: isScrolled ? 'saturate(180%) blur(8px)' : 'none',
          boxShadow: isScrolled ? '0 1px 0 rgba(16,24,40,0.08)' : 'none',
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2 }}>
            <Box
              onClick={() => navigate('/')}
              sx={{ cursor: 'pointer', display: 'inline-flex' }}
              role="link"
              aria-label="Go to homepage"
            >
              <VidyaHiveLogo size={isMobile ? 'medium' : 'large'} variant="full" color={isScrolled ? 'dark' : 'white'} />
            </Box>
            <Stack direction="row" spacing={3} sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', ml: 'auto', mr: 1 }}>
              {navSections.map((s) => (
                <Button
                  key={s.label}
                  onClick={s.onClick}
                  disableRipple
                  sx={{
                    color: isScrolled ? 'text.primary' : '#fff',
                    fontWeight: 600,
                    bgcolor: 'transparent',
                    px: 0.5,
                    '&:hover': { bgcolor: 'transparent', color: isScrolled ? 'primary.main' : GOLD },
                  }}
                >
                  {s.label}
                </Button>
              ))}
            </Stack>
            <Stack direction="row" spacing={1.5}>
              <Button
                onClick={handleNewSchool}
                sx={{
                  color: isScrolled ? 'text.primary' : '#fff',
                  bgcolor: 'transparent',
                  border: '1px solid',
                  borderColor: isScrolled ? 'divider' : 'rgba(255,255,255,0.5)',
                  '&:hover': { bgcolor: isScrolled ? 'action.hover' : 'rgba(255,255,255,0.12)', borderColor: isScrolled ? 'primary.main' : '#fff' },
                }}
              >
                Sign Up
              </Button>
              <Button
                variant="contained"
                onClick={() => navigate('/login')}
                sx={ isScrolled ? undefined : { bgcolor: '#fff', color: BLUE, '&:hover': { bgcolor: '#EEF3F9' } }}
              >
                Login
              </Button>
            </Stack>
          </Box>
        </Container>
      </Box>

      {/* ---------- Hero ---------- */}
      <Box sx={{ position: 'relative', background: HERO_GRADIENT, color: '#fff', overflow: 'hidden' }}>
        <HexPattern opacity={0.08} />
        <Container maxWidth="lg" sx={{ position: 'relative', pt: { xs: 16, md: 22 }, pb: { xs: 10, md: 16 } }}>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1.05fr 0.95fr' }, gap: { xs: 6, md: 8 }, alignItems: 'center' }}>
            <Box>
              <Box
                sx={{
                  display: 'inline-flex', alignItems: 'center', gap: 1, mb: 3, px: 1.5, py: 0.5,
                  borderRadius: 999, bgcolor: 'rgba(240,194,75,0.15)', border: '1px solid rgba(240,194,75,0.35)',
                }}
              >
                <Box sx={{ width: 7, height: 7, borderRadius: '50%', bgcolor: GOLD }} />
                <Typography variant="caption" sx={{ color: GOLD, fontWeight: 700, letterSpacing: '0.04em' }}>
                  ALL-IN-ONE SCHOOL PLATFORM
                </Typography>
              </Box>
              <Typography
                component="h1"
                sx={{ fontWeight: 800, letterSpacing: '-0.02em', lineHeight: 1.1, color: '#fff', fontSize: { xs: '2.4rem', sm: '3rem', md: '3.6rem' }, mb: 2.5 }}
              >
                Run your school on{' '}
                <Box component="span" sx={{ color: GOLD }}>workflows, not paperwork</Box>
              </Typography>
              <Typography sx={{ color: 'rgba(255,255,255,0.85)', fontSize: { xs: '1.05rem', md: '1.2rem' }, lineHeight: 1.6, maxWidth: 520, mb: 4 }}>
                Vidya Hive turns admissions, attendance, fees and student growth into guided workflows — and every day it shows each person exactly what needs them next.
              </Typography>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                <Button
                  size="large"
                  variant="contained"
                  endIcon={<ArrowForward />}
                  onClick={handleNewSchool}
                  sx={{ bgcolor: GOLD, color: NAVY, fontWeight: 700, px: 3.5, '&:hover': { bgcolor: '#F4CE6A' } }}
                >
                  Start Free Trial
                </Button>
                <Button
                  size="large"
                  startIcon={<PlayArrow />}
                  onClick={handleExistingUser}
                  sx={{ color: '#fff', border: '1px solid rgba(255,255,255,0.5)', px: 3.5, '&:hover': { borderColor: '#fff', bgcolor: 'rgba(255,255,255,0.1)' } }}
                >
                  Book a Demo
                </Button>
              </Stack>
              <Stack direction="row" spacing={3} sx={{ mt: 4, flexWrap: 'wrap' }}>
                {['No credit card required', 'Setup in minutes', 'Free onboarding'].map((t) => (
                  <Box key={t} sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                    <CheckCircle sx={{ fontSize: 18, color: GOLD }} />
                    <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.85)' }}>{t}</Typography>
                  </Box>
                ))}
              </Stack>
            </Box>

            {/* Product preview */}
            <Box sx={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
              <Card sx={{ width: '100%', maxWidth: 420, p: 2.5, borderRadius: 4, boxShadow: '0 24px 60px rgba(2,16,33,0.45)' }}>
                <Box sx={{ display: 'flex', gap: 0.75, mb: 2 }}>
                  {['#EF4444', '#F59E0B', '#16A34A'].map((c) => (
                    <Box key={c} sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: c }} />
                  ))}
                </Box>
                <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1.25, mb: 1.5 }}>
                  {[
                    { v: SCHOOL_STATS.students.toLocaleString('en-IN'), l: 'Students', c: BLUE },
                    { v: `${SCHOOL_STATS.attendanceRate}%`, l: 'Attendance', c: '#16A34A' },
                    { v: formatINRCompact(SCHOOL_STATS.feesCollected), l: 'Fees', c: GOLD_DEEP },
                  ].map((s) => (
                    <Box key={s.l} sx={{ p: 1.25, borderRadius: 2, bgcolor: 'grey.50', border: '1px solid', borderColor: 'divider' }}>
                      <Typography sx={{ fontWeight: 800, color: s.c, fontSize: '1.05rem', lineHeight: 1.1 }}>{s.v}</Typography>
                      <Typography variant="caption">{s.l}</Typography>
                    </Box>
                  ))}
                </Box>
                <Box sx={{ p: 1.75, borderRadius: 2, bgcolor: 'grey.50', border: '1px solid', borderColor: 'divider' }}>
                  <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.primary' }}>Weekly attendance</Typography>
                  <Box sx={{ display: 'flex', alignItems: 'flex-end', gap: 1, height: 84, mt: 1 }}>
                    {[60, 80, 55, 92, 70, 88, 76].map((h, i) => (
                      <Box key={i} sx={{ flex: 1, height: `${h}%`, borderRadius: 1, background: `linear-gradient(180deg, ${BLUE}, ${NAVY})` }} />
                    ))}
                  </Box>
                </Box>
              </Card>
              <Card
                sx={{
                  position: 'absolute', bottom: -18, left: { xs: 8, md: -8 }, px: 1.75, py: 1.25, borderRadius: 3,
                  display: 'flex', alignItems: 'center', gap: 1.25, boxShadow: '0 12px 30px rgba(2,16,33,0.35)',
                }}
              >
                <Box sx={{ width: 34, height: 34, borderRadius: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: 'rgba(22,163,74,0.12)', color: 'success.main' }}>
                  <Verified sx={{ fontSize: 20 }} />
                </Box>
                <Box>
                  <Typography variant="caption" sx={{ display: 'block', color: 'text.secondary', lineHeight: 1.1 }}>Fees collected this term</Typography>
                  <Typography sx={{ fontWeight: 800, fontSize: '0.95rem', color: 'text.primary' }}>₹2.75 L</Typography>
                </Box>
              </Card>
            </Box>
          </Box>

          {/* Inline stats strip */}
          <Box
            sx={{
              mt: { xs: 8, md: 12 }, pt: 4, borderTop: '1px solid rgba(255,255,255,0.15)',
              display: 'grid', gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(4, 1fr)' }, gap: 3,
            }}
          >
            {stats.map((s) => (
              <Box key={s.label} sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <Box sx={{ color: GOLD, display: 'flex' }}>{s.icon}</Box>
                <Box>
                  <Typography sx={{ fontWeight: 800, fontSize: '1.4rem', color: '#fff', lineHeight: 1 }}>{s.value}</Typography>
                  <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>{s.label}</Typography>
                </Box>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      {/* ---------- Features ---------- */}
      <Container id="features" maxWidth="lg" sx={{ py: { xs: 9, md: 14 }, scrollMarginTop: 80 }}>
        <Box sx={{ textAlign: 'center', maxWidth: 640, mx: 'auto', mb: { xs: 6, md: 8 } }}>
          <Typography variant="overline" sx={{ color: BLUE, fontWeight: 700, letterSpacing: '0.08em' }}>
            EVERYTHING IN ONE PLACE
          </Typography>
          <Typography variant="h3" sx={{ mt: 1, mb: 2 }}>
            One platform for the entire school
          </Typography>
          <Typography variant="h6" sx={{ color: 'text.secondary', fontWeight: 400 }}>
            Replace a dozen disconnected tools with a single system your staff, students and parents actually enjoy using.
          </Typography>
        </Box>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' }, gap: 3 }}>
          {features.map((feature) => (
            <Card
              key={feature.title}
              sx={{ p: 3, height: '100%', transition: 'transform .2s ease, box-shadow .2s ease', '&:hover': { transform: 'translateY(-4px)', boxShadow: '0 16px 32px rgba(16,24,40,0.1)', borderColor: 'primary.main' } }}
            >
              <Box sx={{ width: 48, height: 48, borderRadius: 2.5, display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: 'rgba(11,95,176,0.1)', color: 'primary.main', mb: 2, '& svg': { fontSize: 26 } }}>
                {feature.icon}
              </Box>
              <Typography variant="h6" sx={{ mb: 0.75 }}>{feature.title}</Typography>
              <Typography variant="body2">{feature.description}</Typography>
            </Card>
          ))}
        </Box>
      </Container>

      {/* ---------- Why VidyaHive + Testimonials ---------- */}
      <Box id="why" sx={{ bgcolor: 'grey.50', borderTop: '1px solid', borderBottom: '1px solid', borderColor: 'divider', py: { xs: 9, md: 14 }, scrollMarginTop: 80 }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: 'center', maxWidth: 640, mx: 'auto', mb: { xs: 6, md: 8 } }}>
            <Typography variant="overline" sx={{ color: GOLD_DEEP, fontWeight: 700, letterSpacing: '0.08em' }}>
              WHY VIDYAHIVE
            </Typography>
            <Typography variant="h3" sx={{ mt: 1, mb: 2 }}>
              Trusted by schools worldwide
            </Typography>
          </Box>

          {/* Benefit strip */}
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 3, mb: { xs: 6, md: 8 } }}>
            {benefits.map((b) => (
              <Card key={b.title} sx={{ p: 3, display: 'flex', gap: 2, alignItems: 'flex-start' }}>
                <Box sx={{ width: 44, height: 44, flexShrink: 0, borderRadius: 2.5, display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: 'rgba(11,95,176,0.1)', color: 'primary.main' }}>
                  {b.icon}
                </Box>
                <Box>
                  <Typography variant="h6" sx={{ mb: 0.5 }}>{b.title}</Typography>
                  <Typography variant="body2">{b.description}</Typography>
                </Box>
              </Card>
            ))}
          </Box>

          {/* Testimonials */}
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' }, gap: 3 }}>
            {testimonials.map((t) => (
              <Card key={t.name} sx={{ p: 3.5, height: '100%', display: 'flex', flexDirection: 'column' }}>
                <FormatQuote sx={{ fontSize: 36, color: GOLD, transform: 'rotate(180deg)', mb: 1 }} />
                <Typography sx={{ color: 'text.primary', lineHeight: 1.7, mb: 3, flexGrow: 1 }}>
                  {t.quote}
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <Avatar sx={{ bgcolor: 'primary.main' }}>{t.avatar}</Avatar>
                  <Box>
                    <Typography variant="subtitle2">{t.name}</Typography>
                    <Typography variant="caption">{t.title}</Typography>
                  </Box>
                </Box>
              </Card>
            ))}
          </Box>
        </Container>
      </Box>

      {/* ---------- Footer ---------- */}
      <Box sx={{ bgcolor: '#0B1B2E', color: '#fff', py: { xs: 7, md: 9 } }}>
        <Container maxWidth="lg">
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: '1.4fr 1fr 1fr 1.2fr' }, gap: { xs: 5, md: 6 }, mb: 6 }}>
            <Box>
              <VidyaHiveLogo size="medium" variant="full" color="white" />
              <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.6)', my: 3, lineHeight: 1.7, maxWidth: 280 }}>
                The School Growth Operating System — guided workflows that help every child, every family and every teacher move forward.
              </Typography>
              <Stack direction="row" spacing={1}>
                {[<Facebook />, <Twitter />, <LinkedIn />, <Instagram />].map((icon, i) => (
                  <IconButton key={i} size="small" sx={{ color: 'rgba(255,255,255,0.7)', '&:hover': { color: GOLD, bgcolor: 'rgba(255,255,255,0.06)' } }}>
                    {icon}
                  </IconButton>
                ))}
              </Stack>
            </Box>

            {Object.entries(footerLinks).map(([heading, links]) => (
              <Box key={heading}>
                <Typography variant="subtitle2" sx={{ color: '#fff', mb: 2 }}>{heading}</Typography>
                <Stack spacing={1.25}>
                  {links.map((link) => (
                    <Typography
                      key={link}
                      variant="body2"
                      component="button"
                      onClick={() => (heading === 'Platform' ? scrollToSection('features') : navigate('/contact'))}
                      sx={{
                        color: 'rgba(255,255,255,0.6)', textDecoration: 'none', textAlign: 'left',
                        background: 'none', border: 'none', p: 0, cursor: 'pointer', font: 'inherit',
                        '&:hover': { color: '#fff' },
                      }}
                    >
                      {link}
                    </Typography>
                  ))}
                </Stack>
              </Box>
            ))}

            <Box>
              <Typography variant="subtitle2" sx={{ color: '#fff', mb: 2 }}>Contact</Typography>
              <Stack spacing={1.5}>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.6)', lineHeight: 1.5 }}>
                  4th Floor, Trident Tower, Baner Road<br />Pune, Maharashtra 411045
                </Typography>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.6)' }}>+91 20 4890 1234</Typography>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.6)' }}>support@vidyahive.com</Typography>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.6)' }}>Mon–Fri: 8AM–6PM EST</Typography>
              </Stack>
            </Box>
          </Box>

          <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', mb: 3 }} />
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.55)' }}>
              © {new Date().getFullYear()} VidyaHive. All rights reserved.
            </Typography>
            <Stack direction="row" spacing={3} sx={{ flexWrap: 'wrap' }}>
              {['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'GDPR'].map((p) => (
                <Typography
                  key={p}
                  variant="body2"
                  component="button"
                  onClick={() => navigate('/contact')}
                  sx={{
                    color: 'rgba(255,255,255,0.55)', textDecoration: 'none',
                    background: 'none', border: 'none', p: 0, cursor: 'pointer', font: 'inherit',
                    '&:hover': { color: '#fff' },
                  }}
                >
                  {p}
                </Typography>
              ))}
            </Stack>
          </Box>
        </Container>
      </Box>

      {/* ---------- Role Selection Modal ---------- */}
      <Dialog open={roleModalOpen} onClose={() => setRoleModalOpen(false)} maxWidth="sm" fullWidth>
        <DialogContent sx={{ p: { xs: 3, sm: 4 } }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
            <VidyaHiveLogo size="medium" variant="full" color="primary" />
            <IconButton onClick={() => setRoleModalOpen(false)} size="small" sx={{ mt: -0.5, mr: -0.5 }}>
              <Close />
            </IconButton>
          </Box>
          <Typography variant="h6" sx={{ mt: 2 }}>Welcome back</Typography>
          <Typography variant="body2" sx={{ mb: 3 }}>Select your role to continue to your dashboard.</Typography>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2, 1fr)', sm: 'repeat(3, 1fr)' }, gap: 1.5 }}>
            {roles.map((role) => {
              const isSigningIn = signingInRole === role.name;
              const busy = signingInRole !== null;
              return (
                <Card
                  key={role.name}
                  onClick={() => !busy && handleRoleSelect(role.name)}
                  sx={{
                    p: 2, textAlign: 'center', cursor: busy ? 'default' : 'pointer', border: '1px solid', borderColor: 'divider',
                    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1,
                    opacity: busy && !isSigningIn ? 0.5 : 1,
                    transition: 'all .18s ease',
                    '&:hover': busy ? undefined : { borderColor: role.color, color: role.color, transform: 'translateY(-2px)', boxShadow: '0 8px 20px rgba(16,24,40,0.1)' },
                  }}
                >
                  <Box sx={{ color: role.color, display: 'flex', height: 32, alignItems: 'center' }}>
                    {isSigningIn ? <CircularProgress size={24} sx={{ color: role.color }} /> : role.icon}
                  </Box>
                  <Typography variant="body2" sx={{ fontWeight: 600 }}>{role.name}</Typography>
                </Card>
              );
            })}
          </Box>
        </DialogContent>
      </Dialog>

      <ScrollToTopButton />
    </Box>
  );
};

const LandingPage: React.FC = () => (
  <ThemeProvider theme={theme}>
    <LandingPageInner />
  </ThemeProvider>
);

export default LandingPage;
