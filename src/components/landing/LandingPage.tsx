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
  IconButton,
  Stack,
  Divider,
} from '@mui/material';
import {
  School,
  People,
  ArrowForward,
  Close,
  Person,
  Group,
  Book,
  Business,
  SupervisorAccount,
  Settings,
  Dashboard,
  Notifications,
  Payment,
  Assignment,
  Schedule,
  Assessment,
  CheckCircle,
  Star,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const LandingPage: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const navigate = useNavigate();
  const [roleModalOpen, setRoleModalOpen] = useState(false);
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
      icon: <Dashboard sx={{ fontSize: 40, color: '#1E40AF' }} />,
      title: 'Comprehensive Dashboard',
      description: 'Real-time insights and analytics for informed decision-making',
      color: '#1E40AF',
    },
    {
      icon: <People sx={{ fontSize: 40, color: '#3B82F6' }} />,
      title: 'Student Management',
      description: 'Complete student profiles, attendance tracking, and performance monitoring',
      color: '#3B82F6',
    },
    {
      icon: <Assignment sx={{ fontSize: 40, color: '#60A5FA' }} />,
      title: 'Assignment Management',
      description: 'Create, assign, and grade assignments with automated notifications',
      color: '#60A5FA',
    },
    {
      icon: <Schedule sx={{ fontSize: 40, color: '#6B7280' }} />,
      title: 'Smart Scheduling',
      description: 'Automated timetable generation and resource allocation',
      color: '#6B7280',
    },
    {
      icon: <Payment sx={{ fontSize: 40, color: '#1E40AF' }} />,
      title: 'Fee Management',
      description: 'Streamlined fee collection and payment tracking',
      color: '#1E40AF',
    },
    {
      icon: <Notifications sx={{ fontSize: 40, color: '#3B82F6' }} />,
      title: 'Communication Hub',
      description: 'Seamless communication between teachers, parents, and students',
      color: '#3B82F6',
    },
  ];

  const benefits = [
    'Reduce administrative workload by 70%',
    'Improve parent-teacher communication by 85%',
    'Real-time attendance and performance tracking',
    'Automated report generation and analytics',
    'Secure data management with regular backups',
    '24/7 technical support and training',
  ];

  const stats = [
    { value: '10,000+', label: 'Active Students' },
    { value: '500+', label: 'Schools Partnered' },
    { value: '2,000+', label: 'Teachers' },
    { value: '99.9%', label: 'Uptime' },
  ];

  const handleExistingUser = () => setRoleModalOpen(true);
  const handleNewSchool = () => navigate('/signup');

  const handleRoleSelect = (role: string) => {
    setRoleModalOpen(false);
    localStorage.setItem('userRole', role);
    localStorage.setItem('isLoggedIn', 'true');
    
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
      default:
        navigate('/dashboard');
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      {/* Header */}
      <Box className={`sticky-navbar ${isScrolled ? 'scrolled' : ''}`} sx={{
        py: { xs: 1, md: 2 },
        bgcolor: 'white !important',
        background: 'white !important',
        borderBottom: 'none',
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
                onClick={handleNewSchool}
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

      {/* Hero Section - About Our Application */}
      <Box className="landing-hero" sx={{
        color: 'white',
        pt: { xs: 10, md: 18 },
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
                Streamline operations, enhance communication, and boost academic excellence with our comprehensive school management platform designed for modern educational institutions.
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
                  onClick={handleNewSchool}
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
              <Card sx={{
                bgcolor: 'rgba(255,255,255,0.15)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(255,255,255,0.3)',
                borderRadius: 6,
                p: 4,
                maxWidth: 350,
                width: '100%',
                textAlign: 'center',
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
        </Container>
      </Box>

      {/* Analytics Section */}
      <Box className="landing-stats" sx={{ 
        py: { xs: 8, md: 12 }, 
        px: { xs: 2, md: 4 },
        color: 'white'
      }}>
        <Container maxWidth="xl">
          <Box sx={{ textAlign: 'center', mb: { xs: 6, md: 8 } }}>
            <Typography variant={isMobile ? 'h4' : 'h3'} fontWeight="bold" gutterBottom>
              Powerful Analytics & Insights
            </Typography>
            <Typography variant={isMobile ? 'body1' : 'h6'} sx={{ opacity: 0.9, maxWidth: 600, mx: 'auto' }}>
              Make data-driven decisions with comprehensive analytics and real-time insights
            </Typography>
          </Box>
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
              Comprehensive Features We Provide
            </Typography>
            <Typography variant={isMobile ? 'body1' : 'h6'} color="text.secondary" sx={{ 
              maxWidth: 600, 
              mx: 'auto',
              fontSize: { xs: '1rem', md: '1.125rem' }
            }}>
              Everything you need to manage your school efficiently and effectively
            </Typography>
          </Box>
          <Box sx={{ 
            display: 'grid', 
            gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(3, 1fr)' },
            gap: 4
          }}>
            {features.map((feature, index) => (
              <Box key={index}>
                <Card sx={{ 
                  p: { xs: 4, md: 6 }, 
                  height: '100%', 
                  minHeight: { xs: 280, md: 320 },
                  textAlign: 'center',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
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
              </Box>
            ))}
          </Box>
        </Container>
      </Box>

      {/* Why Choose Our Platform Section */}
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
                    Success Story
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
                      Dr. Sarah Johnson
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

      {/* Ready to Transform Section */}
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
                onClick={handleNewSchool}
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
                onClick={handleExistingUser}
              >
                Sign In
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
                >
                  Terms of Service
                </Button>
              </Box>
            </Box>
          </Box>

          <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', mb: { xs: 4, md: 6 } }} />
          
          <Box sx={{ 
            display: 'flex', 
            justifyContent: 'center', 
            alignItems: 'center'
          }}>
            <Typography variant="body2" sx={{ opacity: 0.7 }}>
              © 2024 VidyaHive. All rights reserved.
            </Typography>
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
                    height: 120,
                    textAlign: 'center',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease-in-out',
                    border: '2px solid transparent',
                    bgcolor: 'background.paper',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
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
    </Box>
  );
};

export default LandingPage; 