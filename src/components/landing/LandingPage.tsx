import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Card,
  Avatar,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  useTheme,
  useMediaQuery,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  IconButton,
  Stack,
  Divider,
} from '@mui/material';
import {
  School,
  People,
  CheckCircle,
  Star,
  ArrowForward,
  Close,
  Person,
  Group,
  Book,
  Shield,
  CalendarToday,
  Business,
  SupervisorAccount,
  Settings,
  Assessment,
  PlayArrow,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const LandingPage: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const navigate = useNavigate();
  const [roleModalOpen, setRoleModalOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const [signupOpen, setSignupOpen] = useState(false);
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [loginLoading, setLoginLoading] = useState(false);
  const [demoForm, setDemoForm] = useState({ 
    schoolName: '', 
    email: '', 
    phoneNumber: '', 
    affiliatedBoard: '' 
  });
  const [demoLoading, setDemoLoading] = useState(false);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle scroll for sticky navbar
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const roles = [
    { name: 'Academic Owner', icon: <Business sx={{ fontSize: 32, color: '#1E40AF' }} />, color: '#1E40AF' },
    { name: 'Principal', icon: <SupervisorAccount sx={{ fontSize: 32, color: '#3B82F6' }} />, color: '#3B82F6' },
    { name: 'Class Teacher', icon: <Group sx={{ fontSize: 32, color: '#60A5FA' }} />, color: '#60A5FA' },
    { name: 'Subject Teacher', icon: <Book sx={{ fontSize: 32, color: '#6B7280' }} />, color: '#6B7280' },
    { name: 'Parent', icon: <Person sx={{ fontSize: 32, color: '#3B82F6' }} />, color: '#3B82F6' },
    { name: 'Student', icon: <School sx={{ fontSize: 32, color: '#60A5FA' }} />, color: '#60A5FA' },
    { name: 'Other Staff', icon: <Settings sx={{ fontSize: 32, color: '#9CA3AF' }} />, color: '#9CA3AF' },
  ];

  const features = [
    {
      icon: <People sx={{ fontSize: 40, color: '#1E40AF' }} />,
      title: 'Student Management',
      description: 'Comprehensive student profiles, attendance tracking, and performance monitoring',
      color: '#1E40AF',
    },
    {
      icon: <Book sx={{ fontSize: 40, color: '#3B82F6' }} />,
      title: 'Academic Excellence',
      description: 'Curriculum planning, assessment tools, and progress tracking for better learning outcomes',
      color: '#3B82F6',
    },
    {
      icon: <CalendarToday sx={{ fontSize: 40, color: '#60A5FA' }} />,
      title: 'Smart Scheduling',
      description: 'Automated timetable generation, event management, and resource allocation',
      color: '#60A5FA',
    },
    {
      icon: <Shield sx={{ fontSize: 40, color: '#6B7280' }} />,
      title: 'Secure Platform',
      description: 'Role-based access control ensuring data privacy and security for all users',
      color: '#6B7280',
    },
  ];

  const benefits = [
    'Reduce administrative workload by 70%',
    'Improve parent-teacher communication',
    'Real-time attendance and performance tracking',
    'Automated report generation and analytics',
    'Secure data management with regular backups',
    '24/7 technical support and training',
  ];

  const testimonials = [
    {
      name: 'Dr. Sarah Johnson',
      role: 'Principal',
      school: 'Lincoln High School',
      comment: 'VidyaHive transformed how we track student progress. Our test scores improved by 25% in just one semester with better data insights and parent engagement.',
      avatar: 'SJ',
      rating: 5
    },
    {
      name: 'Michael Chen',
      role: 'Academic Director',
      school: 'Oakwood Academy',
      comment: 'The comprehensive dashboard and analytics features have revolutionized our decision-making process. We can now identify and address learning gaps in real-time.',
      avatar: 'MC',
      rating: 5
    },
    {
      name: 'Lisa Rodriguez',
      role: 'School Administrator',
      school: 'Springfield Elementary',
      comment: 'Parent engagement has increased dramatically since implementing VidyaHive. The communication tools and progress tracking features are game-changers.',
      avatar: 'LR',
      rating: 5
    },
    {
      name: 'Dr. Rajesh Kumar',
      role: 'Principal',
      school: 'Delhi Public School',
      comment: 'VidyaHive has streamlined our entire administrative process. From attendance to fee management, everything is now automated and efficient.',
      avatar: 'RK',
      rating: 5
    }
  ];

  const stats = [
    { value: '10,000+', label: 'Active Students' },
    { value: '500+', label: 'Schools Partnered' },
    { value: '2,000+', label: 'Teachers' },
    { value: '99.9%', label: 'Uptime' },
  ];

  const handleExistingUser = () => setRoleModalOpen(true);
  const handleNewSchool = () => setSignupOpen(true);
  const [selectedRole, setSelectedRole] = useState<string | null>(null);
  const [loggedInEmail, setLoggedInEmail] = useState<string>('');

  const handleRoleSelect = (role: string) => {
    setSelectedRole(role);
    setRoleModalOpen(false);
    
    // Store the selected role
    localStorage.setItem('userRole', role);
    
    // For demo purposes, set as logged in
    localStorage.setItem('isLoggedIn', 'true');
    
    // Navigate to appropriate dashboard based on role
    switch (role.toLowerCase()) {
      case 'academic owner':
      case 'principal':
        navigate('/admin-dashboard');
        break;
      case 'class teacher':
      case 'subject teacher':
        navigate('/teacher-dashboard');
        break;
      case 'parent':
        navigate('/parent-dashboard');
        break;
      case 'student':
        navigate('/student-dashboard');
        break;
      case 'other staff':
        navigate('/dashboard');
        break;
      default:
        navigate('/dashboard');
    }
  };
  const handleStartTrial = () => setSignupOpen(true);

  const handleLoginSubmit = async () => {
    setLoginLoading(true);
    try {
      // Simulate login API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // For demo purposes, accept any email/password
      if (loginForm.email && loginForm.password) {
        // Store login state (you can integrate with your auth context here)
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('userEmail', loginForm.email);
        
        setLoggedInEmail(loginForm.email);
        setLoginOpen(false);
        setLoginForm({ email: '', password: '' });
        
        // Show role selection popup after successful login
        setRoleModalOpen(true);
      }
    } catch (error) {
      console.error('Login failed:', error);
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLoginInputChange = (field: string, value: string) => {
    setLoginForm(prev => ({ ...prev, [field]: value }));
  };

  const handleDemoInputChange = (field: string, value: string) => {
    setDemoForm(prev => ({ ...prev, [field]: value }));
  };

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone: string) => {
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
  };

  const validateDemoForm = () => {
    if (!demoForm.schoolName.trim()) return 'School name is required';
    if (!validateEmail(demoForm.email)) return 'Please enter a valid email address';
    if (!validatePhone(demoForm.phoneNumber)) return 'Please enter a valid phone number';
    if (!demoForm.affiliatedBoard.trim()) return 'Affiliated board is required';
    return null;
  };

  const handleDemoSubmit = async () => {
    const error = validateDemoForm();
    if (error) {
      alert(error);
      return;
    }

    setDemoLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      alert('Thank you! We will contact you soon to schedule your demo.');
      setDemoForm({ schoolName: '', email: '', phoneNumber: '', affiliatedBoard: '' });
      setSignupOpen(false);
    } catch (error) {
      alert('Something went wrong. Please try again.');
    } finally {
      setDemoLoading(false);
    }
  };

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      {/* Header */}
      <Box className={`sticky-navbar ${isScrolled ? 'scrolled' : ''}`} sx={{
        py: { xs: 1, md: 2 },
      }}>
        <Container maxWidth="xl">
          <Box sx={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            flexWrap: { xs: 'wrap', sm: 'nowrap' },
            gap: 2
          }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Box sx={{
                width: { xs: 32, md: 40 },
                height: { xs: 32, md: 40 },
                bgcolor: '#1E40AF',
                borderRadius: 2,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <School sx={{ fontSize: { xs: 20, md: 24 }, color: 'white' }} />
              </Box>
              <Typography variant={isMobile ? 'h6' : 'h5'} fontWeight="bold" sx={{ color: '#1F2937' }}>
                VidyaHive
              </Typography>
            </Box>
            <Box sx={{ display: 'flex', gap: { xs: 1, md: 2 }, flexWrap: 'wrap' }}>
              <Button
                variant="outlined"
                size={isMobile ? 'small' : 'medium'}
                sx={{ 
                  color: '#374151',
                  borderColor: '#D1D5DB',
                  '&:hover': { borderColor: '#9CA3AF', bgcolor: '#F9FAFB' }
                }}
                onClick={() => setSignupOpen(true)}
              >
                Get Started
              </Button>
              <Button
                variant="contained"
                size={isMobile ? 'small' : 'medium'}
                sx={{ bgcolor: '#1E40AF', '&:hover': { bgcolor: '#1E3A8A' } }}
                onClick={handleExistingUser}
              >
                Sign In
              </Button>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Hero Section */}
      <Box className="landing-hero" sx={{
        color: 'white',
        pt: { xs: 10, md: 18 }, // Extra padding for fixed navbar
        pb: { xs: 8, md: 16 },
        px: { xs: 2, md: 4 },
        position: 'relative',
        overflow: 'hidden',
      }}>
        <Container maxWidth="xl">
          <Box sx={{ 
            display: 'flex', 
            flexDirection: { xs: 'column', md: 'row' },
            gap: { xs: 6, md: 8 },
            alignItems: 'center',
            py: { xs: 2, md: 4 }
          }}>
            <Box sx={{ flex: { xs: 'none', md: 1 } }}>
              <Typography
                variant={isMobile ? 'h3' : 'h2'}
                fontWeight="bold"
                gutterBottom
                sx={{ 
                  mb: 3,
                  fontSize: { xs: '2rem', sm: '2.5rem', md: '3rem' },
                  lineHeight: 1.2
                }}
              >
                Transform Your School
                <br />
                Management Experience
              </Typography>
              <Typography
                variant={isMobile ? 'body1' : 'h6'}
                sx={{ 
                  mb: 4, 
                  opacity: 0.9, 
                  lineHeight: 1.6,
                  fontSize: { xs: '1rem', md: '1.125rem' }
                }}
              >
                Streamline operations, enhance communication, and boost academic excellence with our comprehensive school management platform.
              </Typography>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3} sx={{ flexWrap: 'wrap' }}>
                <Button
                  variant="contained"
                  size="large"
                  sx={{ 
                    background: 'linear-gradient(135deg, #1E40AF 0%, #3B82F6 100%)',
                    color: 'white',
                    px: { xs: 4, md: 6 },
                    py: { xs: 2, md: 2.5 },
                    '&:hover': { 
                      background: 'linear-gradient(135deg, #1E3A8A 0%, #2563EB 100%)',
                      transform: 'translateY(-2px)',
                      boxShadow: '0 12px 30px rgba(30, 64, 175, 0.4)'
                    },
                    fontWeight: 700,
                    fontSize: { xs: '1rem', md: '1.125rem' },
                    borderRadius: 3,
                    boxShadow: '0 8px 25px rgba(30, 64, 175, 0.3)',
                    textTransform: 'none',
                    transition: 'all 0.3s ease-in-out'
                  }}
                  onClick={() => setSignupOpen(true)}
                  endIcon={<ArrowForward />}
                >
                  Start Free Trial
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  sx={{ 
                    color: 'white', 
                    borderColor: 'white',
                    borderWidth: 2,
                    px: { xs: 4, md: 6 },
                    py: { xs: 2, md: 2.5 },
                    '&:hover': { 
                      borderColor: 'white', 
                      bgcolor: 'rgba(255,255,255,0.1)',
                      borderWidth: 2
                    },
                    fontWeight: 600,
                    fontSize: { xs: '1rem', md: '1.125rem' },
                    borderRadius: 3,
                    textTransform: 'none'
                  }}
                  onClick={handleExistingUser}
                >
                  Sign In
                </Button>
              </Stack>
            </Box>
            <Box sx={{ flex: { xs: 'none', md: 1 } }}>
              <Box sx={{ 
                display: 'flex', 
                justifyContent: 'center',
                alignItems: 'center',
                minHeight: { xs: 200, md: 300 },
                position: 'relative'
              }}>
                {/* School-related decorative elements */}
                <Box sx={{
                  position: 'absolute',
                  top: 20,
                  left: 20,
                  width: 60,
                  height: 60,
                  borderRadius: '50%',
                  bgcolor: 'rgba(255,255,255,0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backdropFilter: 'blur(10px)',
                  zIndex: 1,
                }}>
                  <School sx={{ fontSize: 30, color: 'white' }} />
                </Box>
                <Box sx={{
                  position: 'absolute',
                  top: 100,
                  right: 40,
                  width: 50,
                  height: 50,
                  borderRadius: '50%',
                  bgcolor: 'rgba(255,255,255,0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backdropFilter: 'blur(10px)',
                  zIndex: 1,
                }}>
                  <People sx={{ fontSize: 25, color: 'white' }} />
                </Box>
                <Box sx={{
                  position: 'absolute',
                  bottom: 40,
                  left: 60,
                  width: 70,
                  height: 70,
                  borderRadius: '50%',
                  bgcolor: 'rgba(255,255,255,0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backdropFilter: 'blur(10px)',
                  zIndex: 1,
                }}>
                  <Book sx={{ fontSize: 35, color: 'white' }} />
                </Box>
                <Box sx={{
                  position: 'absolute',
                  bottom: 80,
                  right: 20,
                  width: 45,
                  height: 45,
                  borderRadius: '50%',
                  bgcolor: 'rgba(255,255,255,0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backdropFilter: 'blur(10px)',
                  zIndex: 1,
                }}>
                  <Assessment sx={{ fontSize: 22, color: 'white' }} />
                </Box>
                
                {/* Main illustration */}
                <Card sx={{
                  bgcolor: 'rgba(255,255,255,0.15)',
                  backdropFilter: 'blur(20px)',
                  border: '1px solid rgba(255,255,255,0.3)',
                  borderRadius: 6,
                  p: 4,
                  maxWidth: 350,
                  width: '100%',
                  textAlign: 'center',
                  position: 'relative',
                  zIndex: 10,
                }}>
                  <Typography variant="h6" fontWeight="bold" gutterBottom sx={{ color: 'white' }}>
                    Modern School Management
                  </Typography>
                  <Typography variant="body2" sx={{ color: 'white', opacity: 0.9, mb: 3 }}>
                    Streamlined operations for educational excellence
                  </Typography>
                  <Box sx={{ display: 'flex', justifyContent: 'center', gap: 3 }}>
                    <Box sx={{ textAlign: 'center' }}>
                      <People sx={{ fontSize: 40, color: 'white', mb: 1 }} />
                      <Typography variant="caption" sx={{ color: 'white', opacity: 0.8 }}>
                        Students
                      </Typography>
                    </Box>
                    <Box sx={{ textAlign: 'center' }}>
                      <School sx={{ fontSize: 40, color: 'white', mb: 1 }} />
                      <Typography variant="caption" sx={{ color: 'white', opacity: 0.8 }}>
                        Teachers
                      </Typography>
                    </Box>
                    <Box sx={{ textAlign: 'center' }}>
                      <Assessment sx={{ fontSize: 40, color: 'white', mb: 1 }} />
                      <Typography variant="caption" sx={{ color: 'white', opacity: 0.8 }}>
                        Analytics
                      </Typography>
                    </Box>
                  </Box>
                </Card>
              </Box>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Stats Section */}
      <Box className="landing-stats" sx={{ 
        py: { xs: 8, md: 12 }, 
        px: { xs: 2, md: 4 },
        color: 'white'
      }}>
        <Container maxWidth="xl">
          <Box sx={{ 
            display: 'grid', 
            gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
            gap: { xs: 4, md: 6 }
          }}>
            {stats.map((stat, index) => (
              <Box key={index} sx={{ textAlign: 'center', p: { xs: 2, md: 3 } }}>
                <Typography variant={isMobile ? 'h4' : 'h3'} fontWeight="bold" color="white" gutterBottom>
                  {stat.value}
                </Typography>
                <Typography variant={isMobile ? 'body2' : 'body1'} sx={{ color: 'rgba(255,255,255,0.8)' }}>
                  {stat.label}
                </Typography>
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      {/* Features Section */}
      <Box className="landing-features" sx={{ 
        py: { xs: 12, md: 16 }, 
        px: { xs: 2, md: 4 }
      }}>
        <Container maxWidth="xl">
          <Box sx={{ textAlign: 'center', mb: { xs: 8, md: 12 } }}>
            <Typography variant={isMobile ? 'h4' : 'h3'} fontWeight="bold" gutterBottom sx={{ color: '#1F2937' }}>
              Everything You Need to Manage Your School
            </Typography>
            <Typography variant={isMobile ? 'body1' : 'h6'} color="text.secondary" sx={{ 
              maxWidth: 600, 
              mx: 'auto',
              fontSize: { xs: '1rem', md: '1.125rem' }
            }}>
              Our platform provides comprehensive tools for all stakeholders in the education ecosystem
            </Typography>
          </Box>
          <Box sx={{ 
            display: 'grid', 
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
            gap: { xs: 4, md: 6 }
          }}>
            {features.map((feature, index) => (
                              <Card key={index} sx={{ 
                  p: { xs: 4, md: 6 }, 
                  height: '100%', 
                  textAlign: 'center',
                  transition: 'transform 0.2s, box-shadow 0.2s',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
                  }
                }}>
                                  <Box sx={{
                    width: 80,
                    height: 80,
                    borderRadius: '50%',
                    bgcolor: `${feature.color}15`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mx: 'auto',
                    mb: { xs: 3, md: 4 },
                  }}>
                  {feature.icon}
                </Box>
                                  <Typography variant="h6" fontWeight="bold" gutterBottom sx={{ mb: { xs: 2, md: 3 } }}>
                    {feature.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                    {feature.description}
                  </Typography>
              </Card>
            ))}
          </Box>
        </Container>
      </Box>

      {/* Why Choose Section */}
      <Box className="why-choose-section" sx={{ 
        py: { xs: 12, md: 16 }, 
        px: { xs: 2, md: 4 }
      }}>
        <Container maxWidth="xl">
          <Box sx={{ 
            display: 'grid', 
            gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' },
            gap: { xs: 8, md: 12 },
            alignItems: 'center'
          }}>
            <Box sx={{ flex: { xs: 'none', md: 1 } }}>
              <Typography variant={isMobile ? 'h4' : 'h3'} fontWeight="bold" gutterBottom sx={{ color: '#1F2937' }}>
                Why Schools Choose{' '}
                <Box component="span" sx={{ color: '#3B82F6' }}>VidyaHive</Box>
              </Typography>
              <List sx={{ mt: 3 }}>
                {benefits.map((benefit, index) => (
                  <ListItem key={index} sx={{ px: 0, py: 1 }}>
                    <ListItemIcon sx={{ minWidth: 40 }}>
                      <CheckCircle sx={{ color: '#10B981', fontSize: 24 }} />
                    </ListItemIcon>
                    <ListItemText 
                      primary={benefit}
                      primaryTypographyProps={{
                        variant: 'body1',
                        color: '#374151',
                        fontWeight: 500
                      }}
                    />
                  </ListItem>
                ))}
              </List>
            </Box>
            <Box sx={{ flex: { xs: 'none', md: 1 } }}>
              <Card sx={{ p: { xs: 3, md: 4 } }}>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                  <Box sx={{
                    width: 40,
                    height: 40,
                    borderRadius: '50%',
                    bgcolor: '#3B82F6',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    mr: 2,
                  }}>
                    <Star sx={{ color: 'white', fontSize: 20 }} />
                  </Box>
                  <Typography variant="h6" fontWeight="bold">
                    Student Success Story
                  </Typography>
                </Box>
                <Typography variant="body1" sx={{ 
                  fontStyle: 'italic',
                  color: '#374151',
                  mb: 3,
                  lineHeight: 1.6
                }}>
                  "VidyaHive transformed how we track student progress. Our test scores improved by 25% in just one semester with better data insights and parent engagement."
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Avatar sx={{ bgcolor: '#1E40AF', mr: 2 }}>DS</Avatar>
                  <Box>
                    <Typography variant="body1" fontWeight="bold" color="#1F2937">
                      Dr. Sonali Satapathy
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Principal, Lincoln High School
                    </Typography>
                  </Box>
                </Box>
              </Card>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* CTA Section */}
      <Box className="landing-cta" sx={{
        color: 'white',
        py: { xs: 12, md: 16 },
        px: { xs: 2, md: 4 },
      }}>
        <Container maxWidth="xl">
          <Box sx={{ textAlign: 'center' }}>
            <Typography variant={isMobile ? 'h4' : 'h3'} fontWeight="bold" gutterBottom>
              Ready to Transform Your School?
            </Typography>
            <Typography variant={isMobile ? 'body1' : 'h6'} sx={{ 
              mb: { xs: 6, md: 8 }, 
              opacity: 0.9,
              maxWidth: 600,
              mx: 'auto'
            }}>
              Join thousands of schools already using our platform to improve efficiency and student outcomes
            </Typography>
                          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3} sx={{ justifyContent: 'center' }}>
                <Button
                  variant="contained"
                  size="large"
                  sx={{ 
                    background: 'linear-gradient(135deg, #3B82F6 0%, #60A5FA 100%)',
                    color: 'white',
                    px: { xs: 4, md: 6 },
                    py: { xs: 2, md: 2.5 },
                    '&:hover': { 
                      background: 'linear-gradient(135deg, #2563EB 0%, #3B82F6 100%)',
                      transform: 'translateY(-2px)',
                      boxShadow: '0 12px 30px rgba(59, 130, 246, 0.4)'
                    },
                    fontWeight: 700,
                    fontSize: { xs: '1rem', md: '1.125rem' },
                    borderRadius: 3,
                    boxShadow: '0 8px 25px rgba(59, 130, 246, 0.3)',
                    textTransform: 'none',
                    transition: 'all 0.3s ease-in-out'
                  }}
                  onClick={() => setSignupOpen(true)}
                  endIcon={<ArrowForward />}
                >
                  Get Started Now
                </Button>
                <Button
                  variant="outlined"
                  size="large"
                  sx={{ 
                    color: 'white', 
                    borderColor: 'white',
                    borderWidth: 2,
                    px: { xs: 4, md: 6 },
                    py: { xs: 2, md: 2.5 },
                    '&:hover': { 
                      borderColor: 'white', 
                      bgcolor: 'rgba(255,255,255,0.1)',
                      borderWidth: 2
                    },
                    fontWeight: 600,
                    fontSize: { xs: '1rem', md: '1.125rem' },
                    borderRadius: 3,
                    textTransform: 'none'
                  }}
                  onClick={() => navigate('/features')}
                >
                  Learn More
                </Button>
              </Stack>
          </Box>
        </Container>
      </Box>

      {/* Footer */}
      <Box className="footer-section" sx={{ 
        color: 'white', 
        py: { xs: 8, md: 12 },
        px: { xs: 2, md: 4 }
      }}>
        <Container maxWidth="xl">
          <Box sx={{ 
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: 'repeat(4, 1fr)' },
            gap: { xs: 6, md: 8 },
            mb: { xs: 6, md: 8 }
          }}>
            {/* Company Info */}
            <Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                <Box sx={{
                  width: 40,
                  height: 40,
                  bgcolor: '#1E40AF',
                  borderRadius: 2,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <School sx={{ fontSize: 24, color: 'white' }} />
                </Box>
                <Typography variant="h6" fontWeight="bold">
                  VidyaHive
                </Typography>
              </Box>
              <Typography variant="body2" sx={{ opacity: 0.7, mb: 2 }}>
                Transforming education through innovative school management solutions.
              </Typography>
            </Box>

            {/* Quick Links */}
            <Box>
              <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>
                Quick Links
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                <Button 
                  sx={{ 
                    color: 'white', 
                    opacity: 0.7, 
                    justifyContent: 'flex-start',
                    textTransform: 'none',
                    '&:hover': { opacity: 1 }
                  }}
                  onClick={() => navigate('/features')}
                >
                  Features
                </Button>
                <Button 
                  sx={{ 
                    color: 'white', 
                    opacity: 0.7, 
                    justifyContent: 'flex-start',
                    textTransform: 'none',
                    '&:hover': { opacity: 1 }
                  }}
                  onClick={() => navigate('/pricing')}
                >
                  Pricing
                </Button>
                <Button 
                  sx={{ 
                    color: 'white', 
                    opacity: 0.7, 
                    justifyContent: 'flex-start',
                    textTransform: 'none',
                    '&:hover': { opacity: 1 }
                  }}
                  onClick={() => navigate('/about')}
                >
                  About Us
                </Button>
              </Box>
            </Box>

            {/* Support */}
            <Box>
              <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>
                Support
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                <Button 
                  sx={{ 
                    color: 'white', 
                    opacity: 0.7, 
                    justifyContent: 'flex-start',
                    textTransform: 'none',
                    '&:hover': { opacity: 1 }
                  }}
                  onClick={() => navigate('/help')}
                >
                  Help Center
                </Button>
                <Button 
                  sx={{ 
                    color: 'white', 
                    opacity: 0.7, 
                    justifyContent: 'flex-start',
                    textTransform: 'none',
                    '&:hover': { opacity: 1 }
                  }}
                  onClick={() => navigate('/contact')}
                >
                  Contact Us
                </Button>
                <Button 
                  sx={{ 
                    color: 'white', 
                    opacity: 0.7, 
                    justifyContent: 'flex-start',
                    textTransform: 'none',
                    '&:hover': { opacity: 1 }
                  }}
                  onClick={() => navigate('/docs')}
                >
                  Documentation
                </Button>
              </Box>
            </Box>

            {/* Legal */}
            <Box>
              <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>
                Legal
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                <Button 
                  sx={{ 
                    color: 'white', 
                    opacity: 0.7, 
                    justifyContent: 'flex-start',
                    textTransform: 'none',
                    '&:hover': { opacity: 1 }
                  }}
                  onClick={() => navigate('/privacy')}
                >
                  Privacy Policy
                </Button>
                <Button 
                  sx={{ 
                    color: 'white', 
                    opacity: 0.7, 
                    justifyContent: 'flex-start',
                    textTransform: 'none',
                    '&:hover': { opacity: 1 }
                  }}
                  onClick={() => navigate('/terms')}
                >
                  Terms of Service
                </Button>
              </Box>
            </Box>
          </Box>

          <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', mb: { xs: 4, md: 6 } }} />
          
          <Box sx={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            flexWrap: { xs: 'wrap', sm: 'nowrap' },
            gap: { xs: 3, md: 4 }
          }}>
            <Typography variant="body2" sx={{ opacity: 0.7 }}>
              © 2024 VidyaHive. All rights reserved.
            </Typography>
            <Box sx={{ display: 'flex', gap: { xs: 2, md: 3 } }}>
              <Typography variant="body2" sx={{ opacity: 0.7 }}>
                Made with ❤️ for education
              </Typography>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Role Selection Modal */}
      <Dialog 
        open={roleModalOpen} 
        onClose={() => setRoleModalOpen(false)} 
        maxWidth="sm" 
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 3,
            maxWidth: { xs: '95vw', sm: 600 }
          }
        }}
      >
        <DialogTitle>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h5" fontWeight="bold" sx={{ color: '#1E40AF' }}>
              Welcome to VidyaHive
            </Typography>
            <IconButton onClick={() => setRoleModalOpen(false)}>
              <Close />
            </IconButton>
          </Box>
        </DialogTitle>
        <DialogContent>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
            Please select your role to continue to your dashboard.
          </Typography>
          <Box sx={{ 
            display: 'grid', 
            gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
            gap: 2
          }}>
            {roles.map((role, index) => (
              <Box key={index}>
                <Card
                  sx={{
                    p: 3,
                    textAlign: 'center',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease-in-out',
                    border: '2px solid transparent',
                    bgcolor: 'background.paper',
                    '&:hover': {
                      borderColor: role.color,
                      transform: 'translateY(-4px)',
                      boxShadow: `0 12px 30px ${role.color}20`,
                      bgcolor: `${role.color}05`
                    }
                  }}
                  onClick={() => handleRoleSelect(role.name)}
                >
                  <Box sx={{ mb: 2 }}>
                    {role.icon}
                  </Box>
                  <Typography variant="body1" fontWeight="600">
                    {role.name}
                  </Typography>
                </Card>
              </Box>
            ))}
          </Box>
        </DialogContent>
      </Dialog>

      {/* Login Dialog */}
      <Dialog open={loginOpen} onClose={() => setLoginOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h6" fontWeight="bold">
              Welcome Back
            </Typography>
            <IconButton onClick={() => setLoginOpen(false)}>
              <Close />
            </IconButton>
          </Box>
        </DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Sign in to access your VidyaHive dashboard
          </Typography>
          <TextField
            fullWidth
            label="Email"
            type="email"
            margin="normal"
            variant="outlined"
            value={loginForm.email}
            onChange={(e) => handleLoginInputChange('email', e.target.value)}
            disabled={loginLoading}
          />
          <TextField
            fullWidth
            label="Password"
            type="password"
            margin="normal"
            variant="outlined"
            value={loginForm.password}
            onChange={(e) => handleLoginInputChange('password', e.target.value)}
            disabled={loginLoading}
          />
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button 
            onClick={() => setLoginOpen(false)}
            disabled={loginLoading}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleLoginSubmit}
            disabled={loginLoading || !loginForm.email || !loginForm.password}
            sx={{ px: 4 }}
          >
            {loginLoading ? 'Signing In...' : 'Sign In'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* Get Started Dialog */}
      <Dialog open={signupOpen} onClose={() => setSignupOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h5" fontWeight="bold" sx={{ color: '#2F80ED' }}>
              Get Started with VidyaHive
            </Typography>
            <IconButton onClick={() => setSignupOpen(false)}>
              <Close />
            </IconButton>
          </Box>
        </DialogTitle>
        <DialogContent>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
            Choose how you'd like to experience VidyaHive and transform your school management
          </Typography>
          
          {/* Options Grid */}
          <Box sx={{ 
            display: 'grid', 
            gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
            gap: 3,
            mb: 4
          }}>
            {/* Live Demo Option */}
            <Card sx={{ 
              p: 3, 
              textAlign: 'center',
              cursor: 'pointer',
              border: '2px solid transparent',
              transition: 'all 0.2s',
              '&:hover': {
                borderColor: '#1E40AF',
                transform: 'translateY(-2px)',
                boxShadow: '0 8px 25px rgba(30, 64, 175, 0.15)'
              }
            }}>
              <Box sx={{
                width: 60,
                height: 60,
                borderRadius: '50%',
                bgcolor: '#2F80ED',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                mx: 'auto',
                mb: 2
              }}>
                <PlayArrow sx={{ fontSize: 30, color: 'white' }} />
              </Box>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                Live Demo
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Experience VidyaHive in action with a guided tour
              </Typography>
              <Button
                variant="contained"
                size="small"
                sx={{ 
                  bgcolor: '#1E40AF',
                  '&:hover': { bgcolor: '#1E3A8A' }
                }}
              >
                Start Demo
              </Button>
            </Card>

            {/* Sign Up Option */}
            <Card sx={{ 
              p: 3, 
              textAlign: 'center',
              cursor: 'pointer',
              border: '2px solid transparent',
              transition: 'all 0.2s',
              '&:hover': {
                borderColor: '#1E40AF',
                transform: 'translateY(-2px)',
                boxShadow: '0 8px 25px rgba(30, 64, 175, 0.15)'
              }
            }}>
              <Box sx={{
                width: 60,
                height: 60,
                borderRadius: '50%',
                bgcolor: '#3B82F6',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                mx: 'auto',
                mb: 2
              }}>
                <School sx={{ fontSize: 30, color: 'white' }} />
              </Box>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                Sign Up
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Create your school account and start managing
              </Typography>
              <Button
                variant="contained"
                size="small"
                sx={{ 
                  bgcolor: '#3B82F6',
                  '&:hover': { bgcolor: '#2563EB' }
                }}
              >
                Create Account
              </Button>
            </Card>

            {/* Request Trial Option */}
            <Card sx={{ 
              p: 3, 
              textAlign: 'center',
              cursor: 'pointer',
              border: '2px solid transparent',
              transition: 'all 0.2s',
              '&:hover': {
                borderColor: '#1E40AF',
                transform: 'translateY(-2px)',
                boxShadow: '0 8px 25px rgba(30, 64, 175, 0.15)'
              }
            }}>
              <Box sx={{
                width: 60,
                height: 60,
                borderRadius: '50%',
                bgcolor: '#3B82F6',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                mx: 'auto',
                mb: 2
              }}>
                <CalendarToday sx={{ fontSize: 30, color: 'white' }} />
              </Box>
              <Typography variant="h6" fontWeight="bold" gutterBottom>
                Request Trial
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Get a free trial with personalized setup
              </Typography>
              <Button
                variant="contained"
                size="small"
                sx={{ 
                  bgcolor: '#3B82F6',
                  '&:hover': { bgcolor: '#2563EB' }
                }}
                onClick={() => {
                  // Show the form below
                }}
              >
                Request Trial
              </Button>
            </Card>
          </Box>

          <Divider sx={{ my: 3 }} />
          
          <Typography variant="h6" fontWeight="bold" sx={{ mb: 3, color: '#1E40AF' }}>
            Request Free Trial
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Fill in your school details and we'll set up your free trial
          </Typography>
          <TextField
            fullWidth
            label="School Name"
            margin="normal"
            variant="outlined"
            value={demoForm.schoolName}
            onChange={(e) => handleDemoInputChange('schoolName', e.target.value)}
            disabled={demoLoading}
            required
          />
          <TextField
            fullWidth
            label="Email"
            type="email"
            margin="normal"
            variant="outlined"
            value={demoForm.email}
            onChange={(e) => handleDemoInputChange('email', e.target.value)}
            disabled={demoLoading}
            required
          />
          <TextField
            fullWidth
            label="Phone Number"
            margin="normal"
            variant="outlined"
            value={demoForm.phoneNumber}
            onChange={(e) => handleDemoInputChange('phoneNumber', e.target.value)}
            disabled={demoLoading}
            required
          />
          <TextField
            fullWidth
            label="Affiliated Board"
            margin="normal"
            variant="outlined"
            value={demoForm.affiliatedBoard}
            onChange={(e) => handleDemoInputChange('affiliatedBoard', e.target.value)}
            disabled={demoLoading}
            placeholder="e.g., CBSE, ICSE, State Board"
            required
          />
        </DialogContent>
        <DialogActions sx={{ p: 3 }}>
          <Button 
            onClick={() => setSignupOpen(false)}
            disabled={demoLoading}
          >
            Cancel
          </Button>
          <Button
            variant="contained"
            onClick={handleDemoSubmit}
            disabled={demoLoading || !demoForm.schoolName || !demoForm.email || !demoForm.phoneNumber || !demoForm.affiliatedBoard}
            sx={{ px: 4 }}
          >
            {demoLoading ? 'Submitting...' : 'Request Demo'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default LandingPage; 