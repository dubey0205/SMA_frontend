import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Card,
  Avatar,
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
  Close,
  Person,
  Group,
  Book,
  Business,
  SupervisorAccount,
  Settings,
  CheckCircle,
  PlayArrow,
  Facebook,
  Twitter,
  LinkedIn,
  Instagram,
  TrendingUp,
  Shield,
  Smartphone,
  Headset,
  Message,
  School as GraduationCap,
  AttachMoney as DollarSign,
  Assignment as ClipboardCheck,
  Description as FileText,
  BarChart as BarChart3,
  CalendarToday,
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
    { name: 'Academic Owner', icon: <Business sx={{ fontSize: 32, color: '#004170' }} />, color: '#004170' },
    { name: 'Principal', icon: <SupervisorAccount sx={{ fontSize: 32, color: '#0056B3' }} />, color: '#0056B3' },
    { name: 'Class Teacher', icon: <Group sx={{ fontSize: 32, color: '#0077CC' }} />, color: '#0077CC' },
    { name: 'Subject Teacher', icon: <Book sx={{ fontSize: 32, color: '#6B7280' }} />, color: '#6B7280' },
    { name: 'Parent', icon: <Person sx={{ fontSize: 32, color: '#0056B3' }} />, color: '#0056B3' },
    { name: 'Student', icon: <School sx={{ fontSize: 32, color: '#0077CC' }} />, color: '#0077CC' },
    { name: 'Other Staff', icon: <Settings sx={{ fontSize: 32, color: '#9CA3AF' }} />, color: '#9CA3AF' },
  ];

  const features = [
    {
      icon: <GraduationCap sx={{ fontSize: 40, color: 'white' }} />,
      title: 'Student Portal',
      description: 'Complete student management with profiles, grades, and progress tracking.',
    },
    {
      icon: <Group sx={{ fontSize: 40, color: 'white' }} />,
      title: 'Staff Management',
      description: 'Comprehensive teacher and staff administration with role-based access.',
    },
    {
      icon: <CalendarToday sx={{ fontSize: 40, color: 'white' }} />,
      title: 'Attendance',
      description: 'Digital attendance tracking with real-time notifications and reports.',
    },
    {
      icon: <DollarSign sx={{ fontSize: 40, color: 'white' }} />,
      title: 'Finance',
      description: 'Complete financial management including fee collection and expense tracking.',
    },
    {
      icon: <FileText sx={{ fontSize: 40, color: 'white' }} />,
      title: 'Academic',
      description: 'Curriculum planning, timetable management, and academic scheduling.',
    },
    {
      icon: <ClipboardCheck sx={{ fontSize: 40, color: 'white' }} />,
      title: 'Examinations',
      description: 'Online exam creation, scheduling, and automated result processing.',
    },
    {
      icon: <Message sx={{ fontSize: 40, color: 'white' }} />,
      title: 'Communication',
      description: 'Integrated messaging system for seamless school-wide communication.',
    },
    {
      icon: <BarChart3 sx={{ fontSize: 40, color: 'white' }} />,
      title: 'Reports',
      description: 'Comprehensive reporting and analytics for informed decision making.',
    },
  ];

  const benefits = [
    {
      icon: <Shield sx={{ fontSize: 40, color: 'white' }} />,
      title: 'Secure & Reliable',
      description: 'Enterprise-grade security with 99.9% uptime guarantee and regular data backups.',
    },
    {
      icon: <Smartphone sx={{ fontSize: 40, color: 'white' }} />,
      title: 'Mobile Ready',
      description: 'Access from anywhere with our responsive design and dedicated mobile apps.',
    },
    {
      icon: <Headset sx={{ fontSize: 40, color: 'white' }} />,
      title: '24/7 Support',
      description: 'Round-the-clock customer support with dedicated account managers.',
    },
  ];

  const testimonials = [
    {
      name: 'Sarah Johnson',
      title: 'Principal, Greenwood High',
      avatar: 'SJ',
      quote: 'VidyaHive has revolutionized how we manage our school. The analytics help us make better decisions, and parents love the communication features.',
    },
    {
      name: 'Michael Chen',
      title: 'Math Teacher, Lincoln Academy',
      avatar: 'MC',
      quote: 'The grade book and assignment tracking features save me hours every week. I can focus more on teaching and less on paperwork.',
    },
    {
      name: 'Emily Rodriguez',
      title: 'Administrator, Oak Valley School',
      avatar: 'ER',
      quote: 'The financial management module has streamlined our fee collection process. We\'ve reduced administrative overhead by 40%.',
    },
  ];

  const handleExistingUser = () => setRoleModalOpen(true);
  const handleNewSchool = () => navigate('/onboarding');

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
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        boxShadow: isScrolled ? '0 2px 20px rgba(0,0,0,0.1)' : 'none',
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
                bgcolor: '#004170',
                borderRadius: 2,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <Typography sx={{ fontSize: { xs: 16, md: 20 }, color: 'white', fontWeight: 'bold' }}>
                  VH
                </Typography>
              </Box>
              <Typography variant={isMobile ? 'h6' : 'h5'} fontWeight="bold" sx={{ color: '#1F2937' }}>
                VidyaHive
              </Typography>
            </Box>
            
            {/* Navigation Links - Removed as requested */}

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
                Sign Up
              </Button>
              <Button
                variant="contained"
                size={isMobile ? 'small' : 'medium'}
                sx={{ bgcolor: '#004170', '&:hover': { bgcolor: '#002E4D' } }}
                onClick={handleExistingUser}
              >
                Login
              </Button>
            </Box>
          </Box>
        </Container>
      </Box>

      {/* Hero Section */}
      <Box sx={{
        background: '#004170',
        color: 'white',
        pt: { xs: 12, md: 20 },
        pb: { xs: 8, md: 16 },
        px: { xs: 2, md: 4 },
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
      }}>
        <Container maxWidth="xl">
          <Box sx={{ 
            display: 'grid', 
            gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, 
            gap: 6, 
            alignItems: 'center' 
          }}>
            <Box>
              <Typography
                variant={isMobile ? 'h3' : 'h2'}
                fontWeight="bold"
                gutterBottom
                sx={{ 
                  mb: 3,
                  fontSize: { xs: '2.5rem', sm: '3rem', md: '3.5rem' },
                  lineHeight: 1.2
                }}
              >
                Transform Your School Management with VidyaHive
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
                Comprehensive school management platform designed to streamline operations, enhance communication, and drive academic excellence.
              </Typography>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3} sx={{ flexWrap: 'wrap' }}>
                <Button
                  variant="outlined"
                  size="large"
                  sx={{ 
                    bgcolor: 'white',
                    color: '#004170',
                    borderColor: '#004170',
                    px: { xs: 4, md: 6 },
                    py: { xs: 2, md: 2.5 },
                    '&:hover': { 
                      bgcolor: '#F9FAFB',
                      borderColor: '#004170',
                    },
                    fontWeight: 700,
                    fontSize: { xs: '1rem', md: '1.125rem' },
                    borderRadius: 3,
                    textTransform: 'none',
                    transition: 'all 0.3s ease-in-out'
                  }}
                  onClick={handleNewSchool}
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
                  startIcon={<PlayArrow />}
                >
                  Watch Demo
                </Button>
              </Stack>
            </Box>
            <Box sx={{ 
              display: 'flex', 
              justifyContent: 'center',
              position: 'relative'
            }}>
              <Card sx={{
                bgcolor: '#1F2937',
                p: 3,
                borderRadius: 4,
                maxWidth: 400,
                width: '100%',
                position: 'relative',
              }}>
                <Box sx={{ 
                  height: 250, 
                  bgcolor: '#374151', 
                  borderRadius: 2,
                  display: 'flex',
                  flexDirection: 'column',
                  p: 2,
                  color: 'white'
                }}>
                  {/* Dashboard Sidebar */}
                  <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
                    <Box sx={{ 
                      width: 60, 
                      bgcolor: '#4B5563', 
                      borderRadius: 1, 
                      p: 1,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 1
                    }}>
                      <Box sx={{ fontSize: 12, textAlign: 'center' }}>Trips</Box>
                      <Box sx={{ fontSize: 12, textAlign: 'center' }}>Campus</Box>
                      <Box sx={{ fontSize: 12, textAlign: 'center' }}>Faculty</Box>
                      <Box sx={{ fontSize: 12, textAlign: 'center' }}>Students</Box>
                      <Box sx={{ fontSize: 12, textAlign: 'center' }}>Analytics</Box>
                    </Box>
                    
                    {/* Dashboard Content */}
                    <Box sx={{ flex: 1, display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 1 }}>
                      <Box sx={{ bgcolor: '#6B7280', borderRadius: 1, p: 1, fontSize: 10 }}>
                        <Box sx={{ textAlign: 'center', fontWeight: 'bold' }}>17.57</Box>
                        <Box sx={{ height: 20, bgcolor: '#10B981', borderRadius: 0.5 }}></Box>
                      </Box>
                      <Box sx={{ bgcolor: '#6B7280', borderRadius: 1, p: 1, fontSize: 10 }}>
                        <Box sx={{ textAlign: 'center', fontWeight: 'bold' }}>One Calls</Box>
                        <Box sx={{ height: 20, bgcolor: '#F59E0B', borderRadius: 0.5 }}></Box>
                      </Box>
                      <Box sx={{ bgcolor: '#6B7280', borderRadius: 1, p: 1, fontSize: 10 }}>
                        <Box sx={{ textAlign: 'center', fontWeight: 'bold' }}>119%</Box>
                        <Box sx={{ height: 20, bgcolor: '#3B82F6', borderRadius: 0.5 }}></Box>
                      </Box>
                      <Box sx={{ bgcolor: '#6B7280', borderRadius: 1, p: 1, fontSize: 10 }}>
                        <Box sx={{ textAlign: 'center', fontWeight: 'bold' }}>School</Box>
                        <Box sx={{ height: 20, bgcolor: '#EF4444', borderRadius: 0.5 }}></Box>
                      </Box>
                    </Box>
                  </Box>
                  
                  <Typography variant="h6" sx={{ textAlign: 'center', mt: 2 }}>
                    School Management
                  </Typography>
                </Box>
              </Card>
            </Box>
                     </Box>
         </Container>
       </Box>

       {/* About Platform Section */}
       <Box sx={{ py: { xs: 8, md: 12 }, px: { xs: 2, md: 4 } }}>
         <Container maxWidth="xl">
           <Box sx={{ textAlign: 'center', mb: { xs: 6, md: 8 } }}>
             <Typography variant={isMobile ? 'h4' : 'h3'} fontWeight="bold" gutterBottom sx={{ color: '#004170' }}>
               About VidyaHive Platform
             </Typography>
             <Typography variant={isMobile ? 'body1' : 'h6'} color="text.secondary" sx={{ 
               maxWidth: 600, 
               mx: 'auto',
               fontSize: { xs: '1rem', md: '1.125rem' }
             }}>
               VidyaHive is a cutting-edge school management system that empowers educational institutions to operate more efficiently while fostering better learning outcomes.
             </Typography>
           </Box>
           <Box sx={{ 
             display: 'grid', 
             gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
             gap: 4
           }}>
             <Card sx={{ 
               p: 4, 
               height: '100%', 
               textAlign: 'center',
               borderRadius: 3,
               background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
               border: '1px solid rgba(0, 65, 112, 0.1)',
               boxShadow: '0 4px 20px rgba(0, 65, 112, 0.1), 0 2px 8px rgba(0, 0, 0, 0.06)',
               transition: 'all 0.3s ease-in-out',
               '&:hover': {
                 boxShadow: '0 8px 30px rgba(0, 65, 112, 0.15), 0 4px 12px rgba(0, 0, 0, 0.1)',
                 transform: 'translateY(-4px)',
                 background: 'linear-gradient(135deg, #ffffff 0%, #f1f5f9 100%)'
               }
             }}>
               <Box sx={{
                 width: 80,
                 height: 80,
                 borderRadius: 2,
                 background: 'linear-gradient(135deg, #004170 0%, #0056B3 100%)',
                 display: 'flex',
                 alignItems: 'center',
                 justifyContent: 'center',
                 mx: 'auto',
                 mb: 3,
                 boxShadow: '0 4px 12px rgba(0, 65, 112, 0.3)'
               }}>
                 <People sx={{ fontSize: 40, color: 'white' }} />
               </Box>
               <Typography variant="h6" fontWeight="bold" gutterBottom sx={{ color: '#004170' }}>
                 Student Management
               </Typography>
               <Typography variant="body2" color="text.secondary">
                 Comprehensive student profiles, enrollment tracking, and academic progress monitoring in one unified system.
               </Typography>
             </Card>
             <Card sx={{ 
               p: 4, 
               height: '100%', 
               textAlign: 'center',
               borderRadius: 3,
               background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
               border: '1px solid rgba(0, 65, 112, 0.1)',
               boxShadow: '0 4px 20px rgba(0, 65, 112, 0.1), 0 2px 8px rgba(0, 0, 0, 0.06)',
               transition: 'all 0.3s ease-in-out',
               '&:hover': {
                 boxShadow: '0 8px 30px rgba(0, 65, 112, 0.15), 0 4px 12px rgba(0, 0, 0, 0.1)',
                 transform: 'translateY(-4px)',
                 background: 'linear-gradient(135deg, #ffffff 0%, #f1f5f9 100%)'
               }
             }}>
               <Box sx={{
                 width: 80,
                 height: 80,
                 borderRadius: 2,
                 background: 'linear-gradient(135deg, #004170 0%, #0056B3 100%)',
                 display: 'flex',
                 alignItems: 'center',
                 justifyContent: 'center',
                 mx: 'auto',
                 mb: 3,
                 boxShadow: '0 4px 12px rgba(0, 65, 112, 0.3)'
               }}>
                 <TrendingUp sx={{ fontSize: 40, color: 'white' }} />
               </Box>
               <Typography variant="h6" fontWeight="bold" gutterBottom sx={{ color: '#004170' }}>
                 Performance Analytics
               </Typography>
               <Typography variant="body2" color="text.secondary">
                 Real-time insights and detailed reports to track academic performance and institutional metrics.
               </Typography>
             </Card>
             <Card sx={{ 
               p: 4, 
               height: '100%', 
               textAlign: 'center',
               borderRadius: 3,
               background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
               border: '1px solid rgba(0, 65, 112, 0.1)',
               boxShadow: '0 4px 20px rgba(0, 65, 112, 0.1), 0 2px 8px rgba(0, 0, 0, 0.06)',
               transition: 'all 0.3s ease-in-out',
               '&:hover': {
                 boxShadow: '0 8px 30px rgba(0, 65, 112, 0.15), 0 4px 12px rgba(0, 0, 0, 0.1)',
                 transform: 'translateY(-4px)',
                 background: 'linear-gradient(135deg, #ffffff 0%, #f1f5f9 100%)'
               }
             }}>
               <Box sx={{
                 width: 80,
                 height: 80,
                 borderRadius: 2,
                 background: 'linear-gradient(135deg, #004170 0%, #0056B3 100%)',
                 display: 'flex',
                 alignItems: 'center',
                 justifyContent: 'center',
                 mx: 'auto',
                 mb: 3,
                 boxShadow: '0 4px 12px rgba(0, 65, 112, 0.3)'
               }}>
                 <Message sx={{ fontSize: 40, color: 'white' }} />
               </Box>
               <Typography variant="h6" fontWeight="bold" gutterBottom sx={{ color: '#004170' }}>
                 Communication Hub
               </Typography>
               <Typography variant="body2" color="text.secondary">
                 Seamless communication between teachers, students, parents, and administration through integrated messaging.
               </Typography>
             </Card>
           </Box>
         </Container>
       </Box>

       {/* Analytics & Insights Section */}
       <Box sx={{ py: { xs: 8, md: 12 }, px: { xs: 2, md: 4 } }}>
         <Container maxWidth="xl">
           <Box sx={{ 
             display: 'grid', 
             gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, 
             gap: 6, 
             alignItems: 'center' 
           }}>
             <Box>
               <Typography variant={isMobile ? 'h4' : 'h3'} fontWeight="bold" gutterBottom sx={{ color: '#004170' }}>
                 Powerful Analytics & Insights
               </Typography>
               <Typography variant={isMobile ? 'body1' : 'h6'} color="text.secondary" sx={{ mb: 4 }}>
                 Make data-driven decisions with comprehensive analytics that provide deep insights into every aspect of your school's performance.
               </Typography>
               <Stack spacing={2}>
                 <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                   <CheckCircle sx={{ color: '#10B981', fontSize: 24 }} />
                   <Typography variant="body1" fontWeight={500}>Academic Performance Tracking</Typography>
                 </Box>
                 <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                   <CheckCircle sx={{ color: '#10B981', fontSize: 24 }} />
                   <Typography variant="body1" fontWeight={500}>Financial Insights</Typography>
                 </Box>
                 <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                   <CheckCircle sx={{ color: '#10B981', fontSize: 24 }} />
                   <Typography variant="body1" fontWeight={500}>Attendance Analytics</Typography>
                 </Box>
               </Stack>
             </Box>
             <Box sx={{ display: 'flex', justifyContent: 'center' }}>
               <Card sx={{
                 bgcolor: '#1F2937',
                 p: 3,
                 borderRadius: 4,
                 maxWidth: 400,
                 width: '100%',
               }}>
                 <Box sx={{ 
                   height: 300, 
                   bgcolor: '#374151', 
                   borderRadius: 2,
                   display: 'flex',
                   flexDirection: 'column',
                   p: 2,
                   color: 'white'
                 }}>
                   {/* Dashboard Sidebar */}
                   <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
                     <Box sx={{ 
                       width: 80, 
                       bgcolor: '#4B5563', 
                       borderRadius: 1, 
                       p: 1,
                       display: 'flex',
                       flexDirection: 'column',
                       gap: 1,
                       fontSize: 10
                     }}>
                       <Box>Trips</Box>
                       <Box>Campus</Box>
                       <Box>Products</Box>
                       <Box>Faculty</Box>
                       <Box>Students</Box>
                       <Box>Analytics</Box>
                       <Box>Images</Box>
                       <Box>Fees/Cost</Box>
                       <Box>Settings</Box>
                       <Box>Activities</Box>
                     </Box>
                     
                     {/* Dashboard Content */}
                     <Box sx={{ flex: 1, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 1 }}>
                       <Box sx={{ bgcolor: '#6B7280', borderRadius: 1, p: 1, fontSize: 8 }}>
                         <Box sx={{ textAlign: 'center', fontWeight: 'bold' }}>17.57</Box>
                         <Box sx={{ height: 15, bgcolor: '#10B981', borderRadius: 0.5 }}></Box>
                       </Box>
                       <Box sx={{ bgcolor: '#6B7280', borderRadius: 1, p: 1, fontSize: 8 }}>
                         <Box sx={{ textAlign: 'center', fontWeight: 'bold' }}>One Calls</Box>
                         <Box sx={{ height: 15, bgcolor: '#F59E0B', borderRadius: 0.5 }}></Box>
                       </Box>
                       <Box sx={{ bgcolor: '#6B7280', borderRadius: 1, p: 1, fontSize: 8 }}>
                         <Box sx={{ textAlign: 'center', fontWeight: 'bold' }}>119%</Box>
                         <Box sx={{ height: 15, bgcolor: '#3B82F6', borderRadius: 0.5 }}></Box>
                       </Box>
                       <Box sx={{ bgcolor: '#6B7280', borderRadius: 1, p: 1, fontSize: 8 }}>
                         <Box sx={{ textAlign: 'center', fontWeight: 'bold' }}>School</Box>
                         <Box sx={{ height: 15, bgcolor: '#EF4444', borderRadius: 0.5 }}></Box>
                       </Box>
                       <Box sx={{ bgcolor: '#6B7280', borderRadius: 1, p: 1, fontSize: 8 }}>
                         <Box sx={{ textAlign: 'center', fontWeight: 'bold' }}>Finity</Box>
                         <Box sx={{ height: 15, bgcolor: '#10B981', borderRadius: 0.5 }}></Box>
                       </Box>
                       <Box sx={{ bgcolor: '#6B7280', borderRadius: 1, p: 1, fontSize: 8 }}>
                         <Box sx={{ textAlign: 'center', fontWeight: 'bold' }}>Performing</Box>
                         <Box sx={{ height: 15, bgcolor: '#F59E0B', borderRadius: 0.5 }}></Box>
                       </Box>
                       <Box sx={{ bgcolor: '#6B7280', borderRadius: 1, p: 1, fontSize: 8 }}>
                         <Box sx={{ textAlign: 'center', fontWeight: 'bold' }}>Potentials</Box>
                         <Box sx={{ height: 15, bgcolor: '#F59E0B', borderRadius: 0.5 }}></Box>
                       </Box>
                       <Box sx={{ bgcolor: '#6B7280', borderRadius: 1, p: 1, fontSize: 8 }}>
                         <Box sx={{ textAlign: 'center', fontWeight: 'bold' }}>Cancel</Box>
                         <Box sx={{ height: 15, bgcolor: '#3B82F6', borderRadius: 0.5 }}></Box>
                       </Box>
                     </Box>
                   </Box>
                 </Box>
               </Card>
             </Box>
           </Box>
         </Container>
       </Box>

       {/* Comprehensive Features Section */}
       <Box sx={{ py: { xs: 8, md: 12 }, px: { xs: 2, md: 4 } }}>
         <Container maxWidth="xl">
           <Box sx={{ textAlign: 'center', mb: { xs: 6, md: 8 } }}>
             <Typography variant={isMobile ? 'h4' : 'h3'} fontWeight="bold" gutterBottom sx={{ color: '#004170' }}>
               Comprehensive Features
             </Typography>
             <Typography variant={isMobile ? 'body1' : 'h6'} color="text.secondary" sx={{ 
               maxWidth: 600, 
               mx: 'auto',
               fontSize: { xs: '1rem', md: '1.125rem' }
             }}>
               Everything you need to manage your school efficiently, all in one integrated platform.
             </Typography>
           </Box>
           <Box sx={{ 
             display: 'grid', 
             gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
             gap: 3
           }}>
             {features.map((feature, index) => (
               <Card key={index} sx={{ 
                 p: 3, 
                 height: '100%', 
                 textAlign: 'center',
                 borderRadius: 3,
                 background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
                 border: '1px solid rgba(0, 65, 112, 0.1)',
                 boxShadow: '0 4px 20px rgba(0, 65, 112, 0.1), 0 2px 8px rgba(0, 0, 0, 0.06)',
                 transition: 'all 0.3s ease-in-out',
                 '&:hover': {
                   boxShadow: '0 8px 30px rgba(0, 65, 112, 0.15), 0 4px 12px rgba(0, 0, 0, 0.1)',
                   transform: 'translateY(-4px)',
                   background: 'linear-gradient(135deg, #ffffff 0%, #f1f5f9 100%)'
                 }
               }}>
                 <Box sx={{
                   width: 60,
                   height: 60,
                   borderRadius: 2,
                   background: 'linear-gradient(135deg, #004170 0%, #0056B3 100%)',
                   display: 'flex',
                   alignItems: 'center',
                   justifyContent: 'center',
                   mx: 'auto',
                   mb: 2,
                   boxShadow: '0 4px 12px rgba(0, 65, 112, 0.3)'
                 }}>
                   {feature.icon}
                 </Box>
                 <Typography variant="h6" fontWeight="bold" gutterBottom sx={{ color: '#004170' }}>
                   {feature.title}
                 </Typography>
                 <Typography variant="body2" color="text.secondary">
                   {feature.description}
                 </Typography>
               </Card>
             ))}
           </Box>
         </Container>
       </Box>

       {/* Why Choose VidyaHive Section */}
       <Box sx={{ py: { xs: 8, md: 12 }, px: { xs: 2, md: 4 } }}>
         <Container maxWidth="xl">
           <Box sx={{ textAlign: 'center', mb: { xs: 6, md: 8 } }}>
             <Typography variant={isMobile ? 'h4' : 'h3'} fontWeight="bold" gutterBottom sx={{ color: '#004170' }}>
               Why Choose VidyaHive?
             </Typography>
             <Typography variant={isMobile ? 'body1' : 'h6'} color="text.secondary" sx={{ 
               maxWidth: 600, 
               mx: 'auto',
               fontSize: { xs: '1rem', md: '1.125rem' }
             }}>
               Join thousands of schools worldwide who trust VidyaHive for their management needs.
             </Typography>
           </Box>
           <Box sx={{ 
             display: 'grid', 
             gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
             gap: 4
           }}>
             {benefits.map((benefit, index) => (
               <Card key={index} sx={{ 
                 p: 4, 
                 height: '100%', 
                 textAlign: 'center',
                 borderRadius: 3,
                 background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
                 border: '1px solid rgba(0, 65, 112, 0.1)',
                 boxShadow: '0 4px 20px rgba(0, 65, 112, 0.1), 0 2px 8px rgba(0, 0, 0, 0.06)',
                 transition: 'all 0.3s ease-in-out',
                 '&:hover': {
                   boxShadow: '0 8px 30px rgba(0, 65, 112, 0.15), 0 4px 12px rgba(0, 0, 0, 0.1)',
                   transform: 'translateY(-4px)',
                   background: 'linear-gradient(135deg, #ffffff 0%, #f1f5f9 100%)'
                 }
               }}>
                 <Box sx={{
                   width: 80,
                   height: 80,
                   borderRadius: '50%',
                   background: 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
                   display: 'flex',
                   alignItems: 'center',
                   justifyContent: 'center',
                   mx: 'auto',
                   mb: 3,
                   boxShadow: '0 4px 12px rgba(16, 185, 129, 0.3)'
                 }}>
                   {benefit.icon}
                 </Box>
                 <Typography variant="h6" fontWeight="bold" gutterBottom sx={{ color: '#004170' }}>
                   {benefit.title}
                 </Typography>
                 <Typography variant="body2" color="text.secondary">
                   {benefit.description}
                 </Typography>
               </Card>
             ))}
           </Box>
         </Container>
       </Box>

       {/* Testimonials Section */}
       <Box sx={{ py: { xs: 8, md: 12 }, px: { xs: 2, md: 4 } }}>
         <Container maxWidth="xl">
           <Box sx={{ textAlign: 'center', mb: { xs: 6, md: 8 } }}>
             <Typography variant={isMobile ? 'h4' : 'h3'} fontWeight="bold" gutterBottom sx={{ color: '#004170' }}>
               What Educators Say
             </Typography>
             <Typography variant={isMobile ? 'body1' : 'h6'} color="text.secondary" sx={{ 
               maxWidth: 600, 
               mx: 'auto',
               fontSize: { xs: '1rem', md: '1.125rem' }
             }}>
               Hear from teachers and administrators who have transformed their schools with VidyaHive.
             </Typography>
           </Box>
           <Box sx={{ 
             display: 'grid', 
             gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' },
             gap: 4
           }}>
             {testimonials.map((testimonial, index) => (
               <Card key={index} sx={{ 
                 p: 4, 
                 height: '100%',
                 borderRadius: 3,
                 background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
                 border: '1px solid rgba(0, 65, 112, 0.1)',
                 boxShadow: '0 4px 20px rgba(0, 65, 112, 0.1), 0 2px 8px rgba(0, 0, 0, 0.06)',
                 transition: 'all 0.3s ease-in-out',
                 '&:hover': {
                   boxShadow: '0 8px 30px rgba(0, 65, 112, 0.15), 0 4px 12px rgba(0, 0, 0, 0.1)',
                   transform: 'translateY(-4px)',
                   background: 'linear-gradient(135deg, #ffffff 0%, #f1f5f9 100%)'
                 }
               }}>
                 <Typography variant="body1" sx={{ 
                   fontStyle: 'italic',
                   color: '#374151',
                   mb: 3,
                   lineHeight: 1.6
                 }}>
                   "{testimonial.quote}"
                 </Typography>
                 <Box sx={{ display: 'flex', alignItems: 'center' }}>
                   <Avatar sx={{ 
                     bgcolor: '#004170', 
                     mr: 2,
                     background: 'linear-gradient(135deg, #004170 0%, #0056B3 100%)',
                     boxShadow: '0 2px 8px rgba(0, 65, 112, 0.3)'
                   }}>{testimonial.avatar}</Avatar>
                   <Box>
                     <Typography variant="body1" fontWeight="bold" color="#004170">
                       {testimonial.name}
                     </Typography>
                     <Typography variant="body2" color="text.secondary">
                       {testimonial.title}
                     </Typography>
                   </Box>
                 </Box>
               </Card>
             ))}
           </Box>
         </Container>
       </Box>

       {/* CTA Section */}
       <Box sx={{
         background: '#004170',
         color: 'white',
         py: { xs: 8, md: 12 },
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
               Join thousands of schools worldwide and experience the power of VidyaHive School Management Platform.
             </Typography>
             <Stack direction={{ xs: 'column', sm: 'row' }} spacing={3} sx={{ justifyContent: 'center' }}>
               <Button
                 variant="outlined"
                 size="large"
                 sx={{ 
                   bgcolor: 'white',
                   color: '#004170',
                   borderColor: '#004170',
                   px: { xs: 4, md: 6 },
                   py: { xs: 2, md: 2.5 },
                   '&:hover': { 
                     bgcolor: '#F9FAFB',
                     borderColor: '#004170',
                   },
                   fontWeight: 700,
                   fontSize: { xs: '1rem', md: '1.125rem' },
                   borderRadius: 3,
                   textTransform: 'none',
                   transition: 'all 0.3s ease-in-out'
                 }}
                 onClick={handleNewSchool}
               >
                 Book a Free Demo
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
                 startIcon={<PlayArrow />}
               >
                 Start Free Trial
               </Button>
             </Stack>
           </Box>
         </Container>
       </Box>

       {/* Footer */}
       <Box sx={{ 
         bgcolor: '#0F172A',
         color: 'white', 
         py: { xs: 6, md: 8 },
         px: { xs: 2, md: 4 }
       }}>
         <Container maxWidth="xl">
           {/* Top Section - Four Columns */}
           <Box sx={{ 
             display: 'grid',
             gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
             gap: { xs: 4, md: 6 },
             mb: 6
           }}>
             {/* Column 1: VidyaHive */}
             <Box>
               <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 3 }}>
                 <Box sx={{
                   width: 40,
                   height: 40,
                   bgcolor: '#004170',
                   borderRadius: 2,
                   display: 'flex',
                   alignItems: 'center',
                   justifyContent: 'center',
                 }}>
                   <School sx={{ fontSize: 20, color: 'white' }} />
                 </Box>
                 <Typography variant="h6" fontWeight="bold">
                   VidyaHive
                 </Typography>
               </Box>
               <Typography variant="body2" sx={{ opacity: 0.7, mb: 4, lineHeight: 1.6 }}>
                 Comprehensive school management solution designed to streamline educational administration and enhance learning outcomes.
               </Typography>
               <Box sx={{ display: 'flex', gap: 2 }}>
                 <IconButton sx={{ color: 'white', opacity: 0.7, '&:hover': { opacity: 1 } }}>
                   <Facebook />
                 </IconButton>
                 <IconButton sx={{ color: 'white', opacity: 0.7, '&:hover': { opacity: 1 } }}>
                   <Twitter />
                 </IconButton>
                 <IconButton sx={{ color: 'white', opacity: 0.7, '&:hover': { opacity: 1 } }}>
                   <LinkedIn />
                 </IconButton>
                 <IconButton sx={{ color: 'white', opacity: 0.7, '&:hover': { opacity: 1 } }}>
                   <Instagram />
                 </IconButton>
               </Box>
             </Box>

             {/* Column 2: Features */}
             <Box>
               <Typography variant="h6" fontWeight="bold" sx={{ mb: 3 }}>
                 Features
               </Typography>
               <Stack spacing={2}>
                 <Button sx={{ 
                   color: 'white', 
                   opacity: 0.7, 
                   justifyContent: 'flex-start',
                   textTransform: 'none',
                   p: 0,
                   minWidth: 'auto',
                   '&:hover': { opacity: 1, bgcolor: 'transparent' }
                 }}>
                   Student Management
                 </Button>
                 <Button sx={{ 
                   color: 'white', 
                   opacity: 0.7, 
                   justifyContent: 'flex-start',
                   textTransform: 'none',
                   p: 0,
                   minWidth: 'auto',
                   '&:hover': { opacity: 1, bgcolor: 'transparent' }
                 }}>
                   Staff Management
                 </Button>
                 <Button sx={{ 
                   color: 'white', 
                   opacity: 0.7, 
                   justifyContent: 'flex-start',
                   textTransform: 'none',
                   p: 0,
                   minWidth: 'auto',
                   '&:hover': { opacity: 1, bgcolor: 'transparent' }
                 }}>
                   Academic Planning
                 </Button>
                 <Button sx={{ 
                   color: 'white', 
                   opacity: 0.7, 
                   justifyContent: 'flex-start',
                   textTransform: 'none',
                   p: 0,
                   minWidth: 'auto',
                   '&:hover': { opacity: 1, bgcolor: 'transparent' }
                 }}>
                   Attendance Tracking
                 </Button>
                 <Button sx={{ 
                   color: 'white', 
                   opacity: 0.7, 
                   justifyContent: 'flex-start',
                   textTransform: 'none',
                   p: 0,
                   minWidth: 'auto',
                   '&:hover': { opacity: 1, bgcolor: 'transparent' }
                 }}>
                   Financial Management
                 </Button>
                 <Button sx={{ 
                   color: 'white', 
                   opacity: 0.7, 
                   justifyContent: 'flex-start',
                   textTransform: 'none',
                   p: 0,
                   minWidth: 'auto',
                   '&:hover': { opacity: 1, bgcolor: 'transparent' }
                 }}>
                   Examination System
                 </Button>
               </Stack>
             </Box>

             {/* Column 3: Support */}
             <Box>
               <Typography variant="h6" fontWeight="bold" sx={{ mb: 3 }}>
                 Support
               </Typography>
               <Stack spacing={2}>
                 <Button sx={{ 
                   color: 'white', 
                   opacity: 0.7, 
                   justifyContent: 'flex-start',
                   textTransform: 'none',
                   p: 0,
                   minWidth: 'auto',
                   '&:hover': { opacity: 1, bgcolor: 'transparent' }
                 }}>
                   Help Center
                 </Button>
                 <Button sx={{ 
                   color: 'white', 
                   opacity: 0.7, 
                   justifyContent: 'flex-start',
                   textTransform: 'none',
                   p: 0,
                   minWidth: 'auto',
                   '&:hover': { opacity: 1, bgcolor: 'transparent' }
                 }}>
                   Documentation
                 </Button>
                 <Button sx={{ 
                   color: 'white', 
                   opacity: 0.7, 
                   justifyContent: 'flex-start',
                   textTransform: 'none',
                   p: 0,
                   minWidth: 'auto',
                   '&:hover': { opacity: 1, bgcolor: 'transparent' }
                 }}>
                   Video Tutorials
                 </Button>
                 <Button sx={{ 
                   color: 'white', 
                   opacity: 0.7, 
                   justifyContent: 'flex-start',
                   textTransform: 'none',
                   p: 0,
                   minWidth: 'auto',
                   '&:hover': { opacity: 1, bgcolor: 'transparent' }
                 }}>
                   Community Forum
                 </Button>
                 <Button sx={{ 
                   color: 'white', 
                   opacity: 0.7, 
                   justifyContent: 'flex-start',
                   textTransform: 'none',
                   p: 0,
                   minWidth: 'auto',
                   '&:hover': { opacity: 1, bgcolor: 'transparent' }
                 }}>
                   Contact Support
                 </Button>
                 <Button sx={{ 
                   color: 'white', 
                   opacity: 0.7, 
                   justifyContent: 'flex-start',
                   textTransform: 'none',
                   p: 0,
                   minWidth: 'auto',
                   '&:hover': { opacity: 1, bgcolor: 'transparent' }
                 }}>
                   System Status
                 </Button>
               </Stack>
             </Box>

             {/* Column 4: Contact Info */}
             <Box>
               <Typography variant="h6" fontWeight="bold" sx={{ mb: 3 }}>
                 Contact Info
               </Typography>
               <Stack spacing={2}>
                 <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                   <Box sx={{ color: 'white', opacity: 0.7 }}>
                     <Box sx={{ width: 16, height: 16 }}>📍</Box>
                   </Box>
                   <Typography variant="body2" sx={{ opacity: 0.7, lineHeight: 1.4 }}>
                     123 Education Blvd, Suite 100<br />
                     Learning City, LC 12345
                   </Typography>
                 </Box>
                 <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                   <Box sx={{ color: 'white', opacity: 0.7 }}>
                     <Box sx={{ width: 16, height: 16 }}>📞</Box>
                   </Box>
                   <Typography variant="body2" sx={{ opacity: 0.7 }}>
                     +1 (800) 123-SCHOOL
                   </Typography>
                 </Box>
                 <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                   <Box sx={{ color: 'white', opacity: 0.7 }}>
                     <Box sx={{ width: 16, height: 16 }}>✉️</Box>
                   </Box>
                   <Typography variant="body2" sx={{ opacity: 0.7 }}>
                     support@vidyahive.com
                   </Typography>
                 </Box>
                 <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                   <Box sx={{ color: 'white', opacity: 0.7 }}>
                     <Box sx={{ width: 16, height: 16 }}>🕒</Box>
                   </Box>
                   <Typography variant="body2" sx={{ opacity: 0.7 }}>
                     Mon-Fri: 8AM-6PM EST
                   </Typography>
                 </Box>
               </Stack>
             </Box>
           </Box>
           
           {/* Bottom Section - Copyright and Policies */}
           <Divider sx={{ borderColor: 'rgba(255,255,255,0.1)', mb: 4 }} />
           
           <Box sx={{ 
             display: 'flex', 
             justifyContent: 'space-between', 
             alignItems: 'center',
             flexWrap: 'wrap',
             gap: 2
           }}>
             <Typography variant="body2" sx={{ opacity: 0.7 }}>
               © 2024 VidyaHive. All rights reserved.
             </Typography>
             <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
               <Button sx={{ 
                 color: 'white', 
                 opacity: 0.7, 
                 textTransform: 'none',
                 p: 0,
                 minWidth: 'auto',
                 fontSize: '0.875rem',
                 '&:hover': { opacity: 1, bgcolor: 'transparent' }
               }}>
                 Privacy Policy
               </Button>
               <Button sx={{ 
                 color: 'white', 
                 opacity: 0.7, 
                 textTransform: 'none',
                 p: 0,
                 minWidth: 'auto',
                 fontSize: '0.875rem',
                 '&:hover': { opacity: 1, bgcolor: 'transparent' }
               }}>
                 Terms of Service
               </Button>
               <Button sx={{ 
                 color: 'white', 
                 opacity: 0.7, 
                 textTransform: 'none',
                 p: 0,
                 minWidth: 'auto',
                 fontSize: '0.875rem',
                 '&:hover': { opacity: 1, bgcolor: 'transparent' }
               }}>
                 Cookie Policy
               </Button>
               <Button sx={{ 
                 color: 'white', 
                 opacity: 0.7, 
                 textTransform: 'none',
                 p: 0,
                 minWidth: 'auto',
                 fontSize: '0.875rem',
                 '&:hover': { opacity: 1, bgcolor: 'transparent' }
               }}>
                 GDPR Compliance
               </Button>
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
             <Typography variant="h5" fontWeight="bold" sx={{ color: '#004170' }}>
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
               <Card
                 key={index}
                 sx={{
                   p: 3,
                   height: 120,
                   textAlign: 'center',
                   cursor: 'pointer',
                   transition: 'all 0.3s ease-in-out',
                   border: '2px solid transparent',
                   borderRadius: 3,
                   background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
                   boxShadow: '0 4px 20px rgba(0, 65, 112, 0.1), 0 2px 8px rgba(0, 0, 0, 0.06)',
                   display: 'flex',
                   flexDirection: 'column',
                   justifyContent: 'center',
                   alignItems: 'center',
                   '&:hover': {
                     borderColor: role.color,
                     transform: 'translateY(-4px)',
                     boxShadow: `0 12px 30px ${role.color}20, 0 8px 30px rgba(0, 65, 112, 0.15)`,
                     background: 'linear-gradient(135deg, #ffffff 0%, #f1f5f9 100%)'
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
             ))}
           </Box>
         </DialogContent>
       </Dialog>
     </Box>
   );
};

export default LandingPage; 