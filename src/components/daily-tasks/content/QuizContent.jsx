import React, { useState } from 'react';
import {
  Box,
  Typography,
  TextField,
  Button,
  Card,
  CardContent,
  Alert,
} from '@mui/material';
import { Send } from '@mui/icons-material';

/**
 * Quiz Content Component
 * 
 * Renders quiz question from payload.quiz.question
 * Format: {"quiz":{"question":"..."}}
 * 
 * @param {Object} props
 * @param {Object} props.payload - Content payload with quiz.question
 * @param {Function} props.onComplete - Callback when quiz is submitted
 */
export function QuizContent({ payload, onComplete }) {
  const [answer, setAnswer] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const question = payload?.quiz?.question || '';

  const handleSubmit = () => {
    if (!answer.trim()) {
      return;
    }
    setSubmitted(true);
    if (onComplete) {
      onComplete({ answer, question });
    }
  };

  if (!question) {
    return (
      <Alert severity="warning">
        Không tìm thấy câu hỏi trong nội dung.
      </Alert>
    );
  }

  return (
    <Card>
      <CardContent>
        <Box mb={3}>
          <Typography variant="h6" className="font-semibold" mb={2}>
            Câu hỏi
          </Typography>
          <Typography variant="body1" color="text.primary">
            {question}
          </Typography>
        </Box>

        {!submitted ? (
          <>
            <TextField
              fullWidth
              multiline
              rows={4}
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="Nhập câu trả lời của bạn..."
              variant="outlined"
              sx={{ mb: 2 }}
            />
            <Button
              variant="contained"
              startIcon={<Send />}
              onClick={handleSubmit}
              disabled={!answer.trim()}
            >
              Gửi câu trả lời
            </Button>
          </>
        ) : (
          <Alert severity="success" sx={{ mt: 2 }}>
            Cảm ơn bạn đã trả lời! Câu trả lời của bạn đã được ghi nhận.
          </Alert>
        )}
      </CardContent>
    </Card>
  );
}

export default QuizContent;



