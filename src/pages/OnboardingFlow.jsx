import React from 'react';
import { Box } from '@mui/material';
import Layout from '../components/layout/Layout';
import OnboardingWizard from '../components/onboarding/OnboardingWizard';

/**
 * Onboarding Flow Page
 *
 * Main page for new user onboarding process.
 * Contains the 4-step wizard for baseline assessment and enrollment.
 *
 * Route: /onboarding
 * Protected: Yes (customer role)
 */
function OnboardingFlow() {
  return (
    <Layout>
      <Box className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
        <OnboardingWizard />
      </Box>
    </Layout>
  );
}

export default OnboardingFlow;
