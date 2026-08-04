import React from 'react';
import { Box, Typography } from '@mui/material';
import { useAuth } from '../../contexts/AuthContext';
import PrincipalAttention from './PrincipalAttention';

/**
 * PrincipalDashboard — the Principal's Home *is* the Attention Center.
 *
 * Leadership is driven by decisions, not navigation, so this screen leads with
 * what needs the Principal today (live from the workflow engine) and nothing
 * else. No fabricated KPIs, no decorative charts — Vidya Hive is an operating
 * system, not a reporting dashboard.
 */

const greetingFor = (name: string) => {
  const hour = new Date().getHours();
  const partOfDay = hour < 12 ? 'morning' : hour < 17 ? 'afternoon' : 'evening';
  return `Good ${partOfDay}, ${name}`;
};

const PrincipalDashboard: React.FC = () => {
  const { user } = useAuth();
  const firstName = user?.firstName || 'Principal';

  return (
    <Box sx={{ p: { xs: 2, sm: 3 } }}>
      {/* Decision-first header — lead with the day, not a module title. */}
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          {greetingFor(firstName)}
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Here’s what needs your attention today.
        </Typography>
      </Box>

      {/* THE HERO: operational attention — live across every workflow. */}
      <PrincipalAttention />
    </Box>
  );
};

export default PrincipalDashboard;
