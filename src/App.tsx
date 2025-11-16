import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Box } from '@mui/material';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { CertificateProvider } from './contexts/CertificateContext';
import { UserRole } from './types';
import Layout from './components/layout/Layout';
import LandingPage from './components/landing/LandingPage';
import LoginForm from './components/auth/LoginForm';
import Dashboard from './components/dashboard/Dashboard';
import OnboardingForm from './components/onboarding/OnboardingForm';
import UserManagement from './components/users/UserManagement';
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

// Protected Route Component
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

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

  return isAuthenticated ? <>{children}</> : <Navigate to="/login" replace />;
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
        <Route 
          path="/login" 
          element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <LoginForm />} 
        />
        
        {/* Protected Routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Layout>
                <Dashboard />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin-dashboard"
          element={
            <ProtectedRoute>
              <Layout>
                <Dashboard />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/teacher-dashboard"
          element={
            <ProtectedRoute>
              <Layout>
                <Dashboard />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/parent-dashboard"
          element={
            <ProtectedRoute>
              <Layout>
                <Dashboard />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/student-dashboard"
          element={
            <ProtectedRoute>
              <Layout>
                <Dashboard />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/users"
          element={
            <ProtectedRoute>
              <Layout>
                <UserManagement />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/students"
          element={
            <ProtectedRoute>
              <Layout>
                <StudentList />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/teachers"
          element={
            <ProtectedRoute>
              <Layout>
                <TeacherList />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/analytics"
          element={
            <ProtectedRoute>
              <Layout>
                <Analytics />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/settings"
          element={
            <ProtectedRoute>
              <Layout>
                <Settings />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/school"
          element={
            <ProtectedRoute>
              <Layout>
                <SchoolManagement />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/school/classes"
          element={
            <ProtectedRoute>
              <Layout>
                <ClassesManagement />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/school/subjects"
          element={
            <ProtectedRoute>
              <Layout>
                <SubjectsManagement />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/school/schedule"
          element={
            <ProtectedRoute>
              <Layout>
                <ScheduleManagement />
              </Layout>
            </ProtectedRoute>
          }
        />
        {/* Teacher Routes */}
        <Route
          path="/classes"
          element={
            <ProtectedRoute>
              <Layout>
                <ClassList />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/attendance"
          element={
            <ProtectedRoute>
              <Layout>
                <AttendanceRoute />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/grades"
          element={
            <ProtectedRoute>
              <Layout>
                <GradeManagement />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/assignments"
          element={
            <ProtectedRoute>
              <Layout>
                <AssignmentManagement />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/schedule"
          element={
            <ProtectedRoute>
              <Layout>
                <ScheduleManagement />
              </Layout>
            </ProtectedRoute>
          }
        />
        
        {/* Parent Routes */}
        <Route
          path="/children"
          element={
            <ProtectedRoute>
              <Layout>
                <ChildrenManagement />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/payments"
          element={
            <ProtectedRoute>
              <Layout>
                <PaymentManagement />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/progress"
          element={
            <ProtectedRoute>
              <Layout>
                <AcademicProgress />
              </Layout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/communication"
          element={
            <ProtectedRoute>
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
    <Box sx={{ width: '100%', overflow: 'hidden' }}>
      <AuthProvider>
        <CertificateProvider>
          <AppContent />
        </CertificateProvider>
      </AuthProvider>
    </Box>
  );
};

export default App;
