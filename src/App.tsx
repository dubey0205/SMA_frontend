import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Box } from '@mui/material';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { CertificateProvider } from './contexts/CertificateContext';
import { QuickActionsProvider } from './contexts/QuickActionsContext';
import { MockTestProvider } from './contexts/MockTestContext';
import { NotificationProvider } from './contexts/NotificationContext';
import { UserRole } from './types';
import Layout from './components/layout/Layout';
import LandingPage from './components/landing/LandingPage';
import LoginForm from './components/auth/LoginForm';
import Dashboard from './components/dashboard/Dashboard';
import OnboardingForm from './components/onboarding/OnboardingForm';
import ContactPage from './components/contact/ContactPage';
import UserManagement from './components/users/UserManagement';
import ProfileManagement from './components/profile/ProfileManagement';
import ErrorBoundary from './components/common/ErrorBoundary';
import FeeManagement from './components/accountant/FeeManagement';
import LibraryManagement from './components/library/LibraryManagement';
import PermissionMatrix from './components/admin/PermissionMatrix';
import HRDashboard from './components/hr/HRDashboard';
import EmployeeManagement from './components/hr/EmployeeManagement';
import PYQManagement from './components/pyq/PYQManagement';
import MockTestManagement from './components/mocktest/MockTestManagement';
import StudentMockTests from './components/mocktest/StudentMockTests';
import NotificationManagement from './components/notifications/NotificationManagement';
import StudentList from './components/students/StudentList';
import TeacherList from './components/teachers/TeacherList';
import Analytics from './components/analytics/Analytics';
import Settings from './components/settings/Settings';
import SchoolManagement from './components/school/SchoolManagement';
import ClassesManagement from './components/school/ClassesManagement';
import SubjectsManagement from './components/school/SubjectsManagement';
import ScheduleManagement from './components/school/ScheduleManagement';
import AttendanceManagement from './components/attendance/AttendanceManagement';
import ClassList from './components/classes/ClassList';
import GradeManagement from './components/grades/GradeManagement';
import AssignmentManagement from './components/assignments/AssignmentManagement';
import ChildrenManagement from './components/parent/ChildrenManagement';
import PaymentManagement from './components/parent/PaymentManagement';
import AcademicProgress from './components/parent/AcademicProgress';
import Communication from './components/parent/Communication';
import AttendanceView from './components/parent/AttendanceView';
import './App.css';

// Conditional Attendance Component
const AttendanceRoute: React.FC = () => {
  const { user } = useAuth();

  if (user?.role === UserRole.PARENT) {
    return <AttendanceView />;
  }

  return <AttendanceManagement />;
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
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        background: 'linear-gradient(135deg, #1e40af 0%, #3b82f6 100%)'
      }}>
        <div style={{
          background: 'white',
          padding: '2rem',
          borderRadius: '12px',
          boxShadow: '0 20px 40px rgba(0,0,0,0.1)'
        }}>
          <div style={{
            width: '40px',
            height: '40px',
            border: '4px solid #e2e8f0',
            borderTop: '4px solid #1e40af',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite'
          }}></div>
      </div>
      </div>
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
            <ProtectedRoute roles={[UserRole.ADMIN, UserRole.ACCOUNTANT]}>
              <Layout>
                <FeeManagement />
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
            <ProtectedRoute roles={[UserRole.ADMIN, UserRole.PRINCIPAL, UserRole.TEACHER, UserRole.STUDENT]}>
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
            <ProtectedRoute roles={[UserRole.ADMIN]}>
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

        {/* Admin + Teacher + Principal */}
        <Route
          path="/students"
          element={
            <ProtectedRoute roles={[UserRole.ADMIN, UserRole.TEACHER, UserRole.PRINCIPAL]}>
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

        {/* Attendance — teacher, parent (view) and student */}
        <Route
          path="/attendance"
          element={
            <ProtectedRoute roles={[UserRole.TEACHER, UserRole.PARENT, UserRole.STUDENT]}>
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
                <PaymentManagement />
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
        
        {/* Catch all route */}
        <Route 
          path="*" 
          element={<Navigate to="/" replace />} 
        />
      </Routes>
    </Router>
  );
};

// Root App Component with Auth Provider
const App: React.FC = () => {
  return (
    <ErrorBoundary>
      <Box sx={{ width: '100%', overflow: 'hidden' }}>
        <AuthProvider>
          <CertificateProvider>
            <QuickActionsProvider>
              <MockTestProvider>
                <NotificationProvider>
                  <AppContent />
                </NotificationProvider>
              </MockTestProvider>
            </QuickActionsProvider>
          </CertificateProvider>
        </AuthProvider>
      </Box>
    </ErrorBoundary>
  );
};

export default App;
