import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Radio,
  RadioGroup,
  FormControlLabel,
  Checkbox,
  FormGroup,
  TextField,
  Rating,
  Card,
  CardContent,
} from '@mui/material';
import { Star } from '@mui/icons-material';

/**
 * Quiz Question Component
 *
 * Renders different question types with appropriate input controls
 *
 * Question Types:
 * - SINGLE_CHOICE: Radio buttons
 * - MULTIPLE_CHOICE: Checkboxes
 * - TEXT: Text area
 * - RATING: Star rating (1-10)
 *
 * @param {Object} props
 * @param {Object} props.question - Question object
 * @param {string|Array} props.answer - Current answer
 * @param {Function} props.onAnswerChange - Callback when answer changes
 * @param {boolean} props.disabled - Disable input (for review mode)
 */
export function QuizQuestion({ question, answer, onAnswerChange, disabled = false }) {
  const [localAnswer, setLocalAnswer] = useState(answer || null);

  useEffect(() => {
    setLocalAnswer(answer || null);
  }, [answer]);

  const handleSingleChoiceChange = (event) => {
    const newAnswer = event.target.value;
    setLocalAnswer(newAnswer);
    onAnswerChange(newAnswer);
  };

  const handleMultipleChoiceChange = (event) => {
    const option = event.target.value;
    const currentAnswers = Array.isArray(localAnswer) ? localAnswer : [];

    let newAnswers;
    if (event.target.checked) {
      newAnswers = [...currentAnswers, option];
    } else {
      newAnswers = currentAnswers.filter((ans) => ans !== option);
    }

    setLocalAnswer(newAnswers);
    onAnswerChange(newAnswers);
  };

  const handleTextChange = (event) => {
    const newAnswer = event.target.value;
    setLocalAnswer(newAnswer);
    onAnswerChange(newAnswer);
  };

  const handleRatingChange = (event, newValue) => {
    const newAnswer = String(newValue);
    setLocalAnswer(newAnswer);
    onAnswerChange(newAnswer);
  };

  // Map backend format to frontend format
  const questionText = question.text || question.questionText;
  const options = question.choices 
    ? Object.entries(question.choices).map(([key, value]) => ({ key, value })) // Keep key-value pairs for choices
    : (question.options || []).map(opt => ({ key: opt, value: opt }));

  const renderQuestionInput = () => {
    // Default to SINGLE_CHOICE if questionType not specified (backend doesn't always provide it)
    const questionType = question.questionType || 'SINGLE_CHOICE';
    
    switch (questionType) {
      case 'SINGLE_CHOICE':
        return (
          <RadioGroup
            value={localAnswer || ''}
            onChange={handleSingleChoiceChange}
            disabled={disabled}
          >
            {options.map((option, index) => {
              const optionValue = typeof option === 'string' ? option : (option.key || option.value);
              const optionLabel = typeof option === 'string' ? option : (option.value || option.key);
              return (
                <FormControlLabel
                  key={index}
                  value={optionValue}
                  control={<Radio />}
                  label={optionLabel}
                  sx={{ mb: 1 }}
                />
              );
            })}
          </RadioGroup>
        );

      case 'MULTIPLE_CHOICE':
        return (
          <FormGroup>
            {options.map((option, index) => {
              const optionValue = typeof option === 'string' ? option : (option.key || option.value);
              const optionLabel = typeof option === 'string' ? option : (option.value || option.key);
              const isChecked = Array.isArray(localAnswer)
                ? localAnswer.includes(optionValue)
                : false;

              return (
                <FormControlLabel
                  key={index}
                  control={
                    <Checkbox
                      checked={isChecked}
                      onChange={handleMultipleChoiceChange}
                      value={optionValue}
                      disabled={disabled}
                    />
                  }
                  label={optionLabel}
                  sx={{ mb: 1 }}
                />
              );
            })}
          </FormGroup>
        );

      case 'TEXT':
        return (
          <TextField
            fullWidth
            multiline
            rows={4}
            value={localAnswer || ''}
            onChange={handleTextChange}
            disabled={disabled}
            placeholder="Nhập câu trả lời của bạn..."
            variant="outlined"
          />
        );

      case 'RATING':
        return (
          <Box>
            <Rating
              name="quiz-rating"
              value={localAnswer ? Number(localAnswer) : 0}
              max={10}
              onChange={handleRatingChange}
              disabled={disabled}
              icon={<Star fontSize="large" />}
              emptyIcon={<Star fontSize="large" />}
              size="large"
            />
            <Typography variant="caption" color="text.secondary" display="block" mt={1}>
              Đánh giá: {localAnswer || '0'} / 10
            </Typography>
          </Box>
        );

      default:
        return <Typography color="error">Loại câu hỏi không hợp lệ</Typography>;
    }
  };

  return (
    <Card sx={{ mb: 3 }}>
      <CardContent>
        <Box mb={3}>
          <Typography variant="h6" className="font-semibold" mb={1}>
            {questionText}
            {question.isRequired && (
              <Typography component="span" color="error" ml={0.5}>
                *
              </Typography>
            )}
          </Typography>
        </Box>

        {renderQuestionInput()}
      </CardContent>
    </Card>
  );
}

export default QuizQuestion;
