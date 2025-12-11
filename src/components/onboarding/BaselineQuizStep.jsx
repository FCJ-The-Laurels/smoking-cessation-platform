import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  Button,
  LinearProgress,
  Alert,
} from '@mui/material';
import { ArrowForward, ArrowBack } from '@mui/icons-material';

/**
 * Baseline Quiz Step (Step 1 of Onboarding)
 *
 * Displays quiz questions one at a time with navigation.
 * Collects answers and calculates scores based on choice weights.
 *
 * @param {Object} props
 * @param {Object} props.quiz - Quiz data from useBaselineQuiz hook
 * @param {Function} props.onComplete - Callback when quiz is completed with answers
 */
export function BaselineQuizStep({ quiz, onComplete }) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({}); // { questionNo: choiceKey }

  const questions = quiz?.questions || [];
  const currentQuestion = questions[currentQuestionIndex];
  const totalQuestions = questions.length;
  const progress = ((currentQuestionIndex + 1) / totalQuestions) * 100;

  const handleAnswerChange = (choiceKey) => {
    setAnswers({
      ...answers,
      [currentQuestion.questionNo]: choiceKey,
    });
  };

  const handleNext = () => {
    if (currentQuestionIndex < totalQuestions - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  const handleBack = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleSubmit = () => {
    // Convert answers to API format: [{ q: 1, score: 3 }, ...]
    // Backend expects: q (question number) and score (1-5)
    // choiceKey is already the score (1-5) based on the choice selection
    const formattedAnswers = Object.entries(answers).map(([questionNo, choiceKey]) => ({
      q: parseInt(questionNo),
      score: (() => {
        const parsed = parseInt(choiceKey, 10);
        if (!Number.isNaN(parsed)) return parsed;
        const letterMap = { A: 1, B: 2, C: 3, D: 4, E: 5 };
        const upper = typeof choiceKey === 'string' ? choiceKey.toUpperCase() : '';
        return letterMap[upper] || 1; // fallback an toàn
      })(),
    }));

    onComplete({
      templateId: quiz.templateId,
      answers: formattedAnswers,
    });
  };

  const isAnswered = answers[currentQuestion?.questionNo] !== undefined;
  const allAnswered = Object.keys(answers).length === totalQuestions;
  const isLastQuestion = currentQuestionIndex === totalQuestions - 1;

  if (!quiz || !currentQuestion) {
    return (
      <Alert severity="info">Loading quiz questions...</Alert>
    );
  }

  return (
    <Box className="max-w-2xl mx-auto">
      {/* Progress Bar */}
      <Box className="mb-6">
        <Box className="flex justify-between mb-2">
          <Typography variant="body2" color="text.secondary">
            Câu hỏi {currentQuestionIndex + 1} / {totalQuestions}
          </Typography>
          <Typography variant="body2" color="primary" fontWeight="bold">
            {Math.round(progress)}%
          </Typography>
        </Box>
        <LinearProgress variant="determinate" value={progress} className="h-2 rounded" />
      </Box>

      {/* Question Card */}
      <Card elevation={3}>
        <CardContent className="p-6">
          <Typography variant="h6" className="mb-4 font-semibold">
            {currentQuestion.questionText || currentQuestion.text}
          </Typography>

          <FormControl component="fieldset" fullWidth>
            <RadioGroup
              value={answers[currentQuestion.questionNo] || ''}
              onChange={(e) => handleAnswerChange(e.target.value)}
            >
              {Object.entries(currentQuestion.choices).map(([key, text]) => (
                <FormControlLabel
                  key={key}
                  value={key}
                  control={<Radio />}
                  label={
                    <Typography variant="body1" className="ml-2">
                      {text}
                    </Typography>
                  }
                  className="mb-3 p-3 border rounded hover:bg-gray-50 transition-colors"
                  sx={{
                    border: answers[currentQuestion.questionNo] === key
                      ? '2px solid'
                      : '1px solid',
                    borderColor: answers[currentQuestion.questionNo] === key
                      ? 'primary.main'
                      : 'grey.300',
                    backgroundColor: answers[currentQuestion.questionNo] === key
                      ? 'primary.50'
                      : 'transparent',
                  }}
                />
              ))}
            </RadioGroup>
          </FormControl>
        </CardContent>
      </Card>

      {/* Navigation Buttons */}
      <Box className="flex justify-between mt-6">
        <Button
          variant="outlined"
          onClick={handleBack}
          disabled={currentQuestionIndex === 0}
          startIcon={<ArrowBack />}
        >
          Quay lại
        </Button>

        {!isLastQuestion ? (
          <Button
            variant="contained"
            onClick={handleNext}
            disabled={!isAnswered}
            endIcon={<ArrowForward />}
          >
            Tiếp theo
          </Button>
        ) : (
          <Button
            variant="contained"
            color="primary"
            onClick={handleSubmit}
            disabled={!allAnswered}
            size="large"
          >
            Hoàn thành đánh giá
          </Button>
        )}
      </Box>
    </Box>
  );
}

export default BaselineQuizStep;
