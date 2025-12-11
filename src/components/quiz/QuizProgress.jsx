import React from 'react';
import { Box, Typography, LinearProgress } from '@mui/material';

/**
 * Quiz Progress Component
 *
 * Displays quiz progress bar and question counter
 *
 * @param {Object} props
 * @param {number} props.currentQuestion - Current question index (0-based)
 * @param {number} props.totalQuestions - Total number of questions
 */
export function QuizProgress({ currentQuestion, totalQuestions }) {
  const progressPercentage = totalQuestions > 0
    ? Math.round(((currentQuestion + 1) / totalQuestions) * 100)
    : 0;

  return (
    <Box mb={3}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
        <Typography variant="body2" color="text.secondary">
          Câu hỏi {currentQuestion + 1} / {totalQuestions}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {progressPercentage}%
        </Typography>
      </Box>
      <LinearProgress
        variant="determinate"
        value={progressPercentage}
        sx={{
          height: 8,
          borderRadius: 1,
          backgroundColor: '#e0e0e0',
          '& .MuiLinearProgress-bar': {
            backgroundColor: '#1976d2',
          },
        }}
      />
    </Box>
  );
}

export default QuizProgress;
