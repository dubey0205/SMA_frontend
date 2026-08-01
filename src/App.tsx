import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Box, CircularProgress, CssBaseline } from '@mui/material';
import { ThemeProvider } from '@mui/material/styles';
import { theme } from './theme/theme';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { CertificateProvider } from './contexts/CertificateContext';
import { QuickActionsProvider } from './contexts/QuickActionsContext';
import { MockTestProvider } from './contexts/MockTestContext';
import { NotificationProvider } from './contexts/NotificationContext';
import { AdminNavProvider } from './contexts/AdminNavContext';
import { FeeProvider } from './contexts/FeeContext';
import { UserRole } from './types';
import Layout from './components/layout/Layout';
import ErrorBoundary from './components/common/ErrorBoundary';
import LandingPage from './components/landing/LandingPage'; // eager: first paint
import './App.css';

// Route components are code-split so the initial bundle stays small.
const LoginForm = lazy(() => import('./components/auth/LoginForm'));
const Dashboard = lazy(() => import('./components/dashboard/Dashboard'));
const OnboardingForm = lazy(() => import('./components/onboarding/OnboardingForm'));
const ContactPage = lazy(() => import('./components/contact/ContactPage'));
const UserManagement = lazy(() => import('./components/users/UserManagement'));
const ProfileManagement = lazy(() => import('./components/profile/ProfileManagement'));
const FeeRelationships = lazy(() => import('./components/fees/FeeRelationships'));
const LibraryManagement = lazy(() => import('./components/library/LibraryManagement'));
const PermissionMatrix = lazy(() => import('./components/admin/PermissionMatrix'));
const HRDashboard = lazy(() => import('./components/hr/HRDashboard'));
const EmployeeManagement = lazy(() => import('./components/hr/EmployeeManagement'));
const PYQManagement = lazy(() => import('./components/pyq/PYQManagement'));
const MockTestManagement = lazy(() => import('./components/mocktest/MockTestManagement'));
const StudentMockTests = lazy(() => import('./components/mocktest/StudentMockTests'));
const NotificationManagement = lazy(() => import('./components/notifications/NotificationManagement'));
const StudentList = lazy(() => import('./components/students/StudentList'));
const AdmissionWorkflow = lazy(() => import('./components/admission/AdmissionWorkflow'));
const TeacherList = lazy(() => import('./components/teachers/TeacherList'));
const Analytics = lazy(() => import('./components/analytics/Analytics'));
const Settings = lazy(() => import('./components/settings/Settings'));
const SchoolManagement = lazy(() => import('./components/school/SchoolManagement'));
const ClassesManagement = lazy(() => import('./components/school/ClassesManagement'));
const SubjectsManagement = lazy(() => import('./components/school/SubjectsManagement'));
const ScheduleManagement = lazy(() => import('./components/school/ScheduleManagement'));
const AttendanceWorkspace = lazy(() => import('./components/attendance/AttendanceWorkspace'));
const ClassList = lazy(() => import('./components/classes/ClassList'));
const GradeManagement = lazy(() => import('./components/grades/GradeManagement'));
const AssignmentManagement = lazy(() => import('./components/assignments/AssignmentManagement'));
const ChildrenManagement = lazy(() => import('./components/parent/ChildrenManagement'));
const GuardianFees = lazy(() => import('./components/parent/GuardianFees'));
const StudentDevelopment = lazy(() => import('./components/development/StudentDevelopment'));
const AcademicProgress = lazy(() => import('./components/parent/AcademicProgress'));
const Communication = lazy(() => import('./components/parent/Communication'));
const AttendanceView = lazy(() => import('./components/parent/AttendanceView'));

const RouteFallback: React.FC = () => (
  <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh', width: '100%' }}>
    <CircularProgress />
  </Box>
);

// Attendance: teachers/admins take the register (real workflow); parents and
// students see the read-only view.
const AttendanceRoute: React.FC = () => {
  const { user } = useAuth();

  if (user?.role === UserRole.PARENT || user?.role === UserRole.STUDENT) {
    return <AttendanceView />;
  }

  return <AttendanceWorkspace />;
};

// Mock tests: students take tests; admin/teacher manage them.
const MockTestRoute: React.FC = () => {
  const { user } = useAuth();
  return user?.role === UserRole.STUDENT ? <StudentMockTests /> : <MockTestManagement />;
};

// Protected Route Component — requires auth, and optionally a specific role.
const ProtectedRoute: React.FC<{ children: React.ReactNode; roles?: UserRole[] }> = ({ children, roles }) => {
  const { isAuthenticated, loading, user } = useAuth();

  if (loading) {
    return (
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '100vh',
          bgcolor: 'background.default',
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  // Not signed in → login.
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Signed in but role not permitted for this route → send to their own dashboard.
  if (roles && user && !roles.includes(user.role)) {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
};

// Main App Component
const AppContent: React.FC = () => {
  const { isAuthenticated } = useAuth();

  return (
    <Router>
      <Suspense fallback={<RouteFallback />}>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/landing" element={<LandingPage />} />
        <Route path="/onboarding" element={<OnboardingForm />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route 
          path="/login" 
          element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <LoginForm />} 
        />
        
        {/* Protected Routes — any authenticated role */}
        {['/dashboard', '/admin-dashboard', '/teacher-dashboard', '/parent-dashboard', '/student-dashboard'].map((path) => (
          <Route
            key={path}
            path={path}
            element={
              <ProtectedRoute>
                <Layout>
                  <Dashboard />
                </Layout>
              </ProtectedRoute>
            }
          />
        ))}
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Layout>
                <ProfileManagement />
              </Layout>
            </ProtectedRoute>
          }
        />

        {/* Admin-only routes */}
        <Route
          path="/users"
          element={
            <ProtectedRoute roles={[UserRole.ADMIN]}>
              <Layout>
                <UserManagement />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/teachers"
          element={
            <ProtectedRoute roles={[UserRole.ADMIN, UserRole.PRINCIPAL]}>
              <Layout>
                <TeacherList />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/analytics"
          element={
            <ProtectedRoute roles={[UserRole.ADMIN, UserRole.PRINCIPAL]}>
              <Layout>
                <Analytics />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/permissions"
          element={
            <ProtectedRoute roles={[UserRole.ADMIN]}>
              <Layout>
                <PermissionMatrix />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/fees"
          element={
            <ProtectedRoute roles={[UserRole.ADMIN, UserRole.ACCOUNTANT, UserRole.PRINCIPAL]}>
              <Layout>
                <FeeRelationships />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/library"
          element={
            <ProtectedRoute roles={[UserRole.ADMIN, UserRole.LIBRARIAN]}>
              <Layout>
                <LibraryManagement />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/hr"
          element={
            <ProtectedRoute roles={[UserRole.ADMIN]}>
              <Layout>
                <HRDashboard />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/hr/employees"
          element={
            <ProtectedRoute roles={[UserRole.ADMIN]}>
              <Layout>
                <EmployeeManagement />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/pyq"
          element={
            <ProtectedRoute roles={[UserRole.ADMIN, UserRole.PRINCIPAL, UserRole.TEACHER, UserRole.STUDENT, UserRole.ACCOUNTANT, UserRole.LIBRARIAN]}>
              <Layout>
                <PYQManagement />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/mock-tests"
          element={
            <ProtectedRoute roles={[UserRole.ADMIN, UserRole.TEACHER, UserRole.STUDENT]}>
              <Layout>
                <MockTestRoute />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/notifications"
          element={
            <ProtectedRoute roles={[UserRole.ADMIN, UserRole.ACCOUNTANT, UserRole.LIBRARIAN]}>
              <Layout>
                <NotificationManagement />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/settings"
          element={
            <ProtectedRoute roles={[UserRole.ADMIN]}>
              <Layout>
                <Settings />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/school"
          element={
            <ProtectedRoute roles={[UserRole.ADMIN]}>
              <Layout>
                <SchoolManagement />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/school/classes"
          element={
            <ProtectedRoute roles={[UserRole.ADMIN]}>
              <Layout>
                <ClassesManagement />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/school/subjects"
          element={
            <ProtectedRoute roles={[UserRole.ADMIN]}>
              <Layout>
                <SubjectsManagement />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/school/schedule"
          element={
            <ProtectedRoute roles={[UserRole.ADMIN]}>
              <Layout>
                <ScheduleManagement />
              </Layout>
            </ProtectedRoute>
          }
        />

        {/* Admission workflow (Workflow 1) — backend-driven */}
        <Route
          path="/admission"
          element={
            <ProtectedRoute roles={[UserRole.ADMIN, UserRole.PRINCIPAL]}>
              <Layout>
                <AdmissionWorkflow />
              </Layout>
            </ProtectedRoute>
          }
        />

        {/* Admin + Teacher + Principal */}
        <Route
          path="/students"
          element={
            <ProtectedRoute roles={[UserRole.ADMIN, UserRole.TEACHER, UserRole.PRINCIPAL, UserRole.ACCOUNTANT, UserRole.LIBRARIAN]}>
              <Layout>
                <StudentList />
              </Layout>
            </ProtectedRoute>
          }
        />

        {/* Teacher + Student routes */}
        <Route
          path="/classes"
          element={
            <ProtectedRoute roles={[UserRole.TEACHER, UserRole.STUDENT]}>
              <Layout>
                <ClassList />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/grades"
          element={
            <ProtectedRoute roles={[UserRole.TEACHER, UserRole.STUDENT]}>
              <Layout>
                <GradeManagement />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/assignments"
          element={
            <ProtectedRoute roles={[UserRole.TEACHER, UserRole.STUDENT]}>
              <Layout>
                <AssignmentManagement />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/schedule"
          element={
            <ProtectedRoute roles={[UserRole.TEACHER, UserRole.STUDENT]}>
              <Layout>
                <ScheduleManagement />
              </Layout>
            </ProtectedRoute>
          }
        />

        {/* Student Development (Workflow 4) — teacher/principal/admin */}
        <Route
          path="/development"
          element={
            <ProtectedRoute roles={[UserRole.ADMIN, UserRole.TEACHER, UserRole.PRINCIPAL]}>
              <Layout>
                <StudentDevelopment />
              </Layout>
            </ProtectedRoute>
          }
        />

        {/* Attendance — teacher/admin take the register; parent & student view */}
        <Route
          path="/attendance"
          element={
            <ProtectedRoute roles={[UserRole.ADMIN, UserRole.TEACHER, UserRole.PARENT, UserRole.STUDENT]}>
              <Layout>
                <AttendanceRoute />
              </Layout>
            </ProtectedRoute>
          }
        />

        {/* Parent routes */}
        <Route
          path="/children"
          element={
            <ProtectedRoute roles={[UserRole.PARENT]}>
              <Layout>
                <ChildrenManagement />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/payments"
          element={
            <ProtectedRoute roles={[UserRole.PARENT]}>
              <Layout>
                <GuardianFees />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/progress"
          element={
            <ProtectedRoute roles={[UserRole.PARENT]}>
              <Layout>
                <AcademicProgress />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/communication"
          element={
            <ProtectedRoute roles={[UserRole.TEACHER, UserRole.PARENT]}>
              <Layout>
                <Communication />
              </Layout>
            </ProtectedRoute>
          }
        />
        
        {/* Catch-all: signed-in users go to their dashboard, not the marketing site. */}
        <Route
          path="*"
          element={<Navigate to={isAuthenticated ? '/dashboard' : '/'} replace />}
        />
      </Routes>
      </Suspense>
    </Router>
  );
};

// Root App Component with Auth Provider
const App: React.FC = () => {
  return (
    <ErrorBoundary>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Box sx={{ width: '100%', overflow: 'hidden' }}>
          <AuthProvider>
          <CertificateProvider>
            <QuickActionsProvider>
              <AdminNavProvider>
                <MockTestProvider>
                  <NotificationProvider>
                    <FeeProvider>
                      <AppContent />
                    </FeeProvider>
                  </NotificationProvider>
                </MockTestProvider>
              </AdminNavProvider>
            </QuickActionsProvider>
          </CertificateProvider>
          </AuthProvider>
        </Box>
      </ThemeProvider>
    </ErrorBoundary>
  );
};

export default App;
