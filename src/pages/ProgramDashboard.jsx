import React from 'react';
import { Box } from '@mui/material';
import Layout from '../components/layout/Layout';
import DashboardLayout from '../components/dashboard/DashboardLayout';

/**
 * Program Dashboard Page
 *
 * Main dashboard for users with active programs.
 * Shows program status, streak, due quizzes, and quick actions.
 *
 * Route: /dashboard
 * Protected: Yes (customer role)
 */
function ProgramDashboard() {
  return (
    <Layout>
      <Box className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
        <DashboardLayout />
      </Box>
    </Layout>
  );
}

export default ProgramDashboard;
