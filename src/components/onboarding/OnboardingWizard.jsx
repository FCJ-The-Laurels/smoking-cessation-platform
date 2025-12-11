import React, { useState } from 'react';
import { Box, Stepper, Step, StepLabel, Paper, Container } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../ui';
import useBaselineQuiz from '../../hooks/onboarding/useBaselineQuiz';
import useSubmitBaseline from '../../hooks/onboarding/useSubmitBaseline';
import useAllPlanTemplates from '../../hooks/onboarding/useAllPlanTemplates';
import useCreateProgram from '../../hooks/program/useCreateProgram';
import BaselineQuizStep from './BaselineQuizStep';
import ResultsStep from './ResultsStep';
import PlanPreviewStep from './PlanPreviewStep';
import EnrollmentStep from './EnrollmentStep';

/**
 * Onboarding Wizard Component
 *
 * Main orchestrator for the 4-step onboarding flow:
 * 1. Baseline Quiz - Assessment questions
 * 2. Results - Show addiction level and recommendation
 * 3. Plan Preview - Show recommended plan details
 * 4. Enrollment - Create program and start journey
 *
 * Manages state across all steps and handles navigation.
 */
export function OnboardingWizard() {
  const navigate = useNavigate();
  const { showToast } = useToast();

  // Wizard state
  const [activeStep, setActiveStep] = useState(0);
  const [baselineResults, setBaselineResults] = useState(null);
  const [selectedPlanId, setSelectedPlanId] = useState(null);

  // API hooks
  const { data: quiz, isLoading: quizLoading } = useBaselineQuiz();
  const { mutate: submitBaseline, isPending: submittingBaseline } = useSubmitBaseline();
  const { data: allTemplates, isLoading: templatesLoading } = useAllPlanTemplates({
    enabled: !!baselineResults, // Only fetch after baseline results available
  });
  const { mutate: createProgram, isPending: enrolling, error: enrollError } = useCreateProgram();

  const steps = [
    'Đánh giá ban đầu',
    'Kết quả',
    'Lộ trình',
    'Bắt đầu hành trình',
  ];

  // Step 1: Handle quiz completion
  const handleQuizComplete = (quizData) => {
    submitBaseline(quizData, {
      onSuccess: (results) => {
        setBaselineResults(results);
        setActiveStep(1); // Move to Results step
        showToast('Đánh giá hoàn tất!', 'success');
      },
      onError: (error) => {
        showToast('Lỗi khi gửi đánh giá. Vui lòng thử lại.', 'error');
        console.error('Baseline submission error:', error);
      },
    });
  };

  // Step 2: Handle results next
  const handleResultsNext = () => {
    setActiveStep(2); // Move to Plan Preview step
  };

  // Step 3: Handle plan selection
  const handlePlanSelect = (planId) => {
    setSelectedPlanId(planId);
    setActiveStep(3); // Move to Enrollment step
  };

  // Step 4: Handle enrollment
  const handleEnroll = (enrollmentData) => {
    // enrollmentData already contains the correct planTemplateId from EnrollmentStep
    createProgram(enrollmentData, {
      onSuccess: (program) => {
        // Show success with confetti-like celebration
        showToast('🎉 Chúc mừng! Bạn đã nhận được huy hiệu "Khởi Hành"!', 'success');

        // Redirect to dashboard after 2 seconds
        setTimeout(() => {
          navigate('/dashboard');
        }, 2000);
      },
      onError: (error) => {
        if (error.status === 409) {
          showToast('Bạn đã có chương trình đang hoạt động', 'error');
        } else {
          showToast('Lỗi khi tạo chương trình. Vui lòng thử lại.', 'error');
        }
        console.error('Program creation error:', error);
      },
    });
  };

  // Render current step content
  const renderStepContent = () => {
    switch (activeStep) {
      case 0:
        return (
          <BaselineQuizStep
            quiz={quiz}
            onComplete={handleQuizComplete}
          />
        );
      case 1:
        return (
          <ResultsStep
            results={baselineResults}
            onNext={handleResultsNext}
          />
        );
      case 2:
        return (
          <PlanPreviewStep
            templates={allTemplates || []}
            recommendedTemplateId={baselineResults?.recommendedTemplateId}
            totalScore={baselineResults?.totalScore}
            severity={baselineResults?.severity}
            isLoading={templatesLoading}
            onSelectPlan={handlePlanSelect}
          />
        );
      case 3:
        return (
          <EnrollmentStep
            selectedPlanId={selectedPlanId || baselineResults?.recommendedTemplateId}
            onEnroll={handleEnroll}
            isEnrolling={enrolling}
            error={enrollError}
          />
        );
      default:
        return null;
    }
  };

  return (
    <Container maxWidth="lg" className="py-8">
      <Paper elevation={2} className="p-6 mb-6">
        <Stepper activeStep={activeStep} alternativeLabel>
          {steps.map((label, index) => (
            <Step key={label} completed={index < activeStep}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>
      </Paper>

      <Box className="min-h-[500px]">
        {quizLoading && activeStep === 0 ? (
          <Box className="flex items-center justify-center h-96">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-forest-600" />
          </Box>
        ) : (
          renderStepContent()
        )}
      </Box>
    </Container>
  );
}

export default OnboardingWizard;
