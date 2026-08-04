import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { UserRole } from '../../types';
import PrincipalDashboard from './PrincipalDashboard';
import RoleHome from './RoleHome';

/**
 * Dashboard router.
 *
 * The Principal lands on the Attention Center (leadership is driven by
 * decisions, not navigation). Every other role gets a lightweight, honest
 * Role Home built from real workflow data — never a decorative dashboard.
 */
const Dashboard: React.FC = () => {
  const { user } = useAuth();

  if (!user) {
    return null;
  }

  if (user.role === UserRole.PRINCIPAL) {
    return <PrincipalDashboard />;
  }

  return <RoleHome />;
};

export default Dashboard;
