import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Button,
  Alert,
  CircularProgress,
  Card,
  CardContent,
} from '@mui/material';
import {
  NavigateBefore,
  NavigateNext,
  Send,
  Quiz as QuizIcon,
} from '@mui/icons-material';
import Layout from '../components/layout/Layout';
import QuizProgress from '../components/quiz/QuizProgress';
import QuizQuestion from '../components/quiz/QuizQuestion';
import QuizResults from '../components/quiz/QuizResults';
import BadgeUnlockAnimation from '../components/quiz/BadgeUnlockAnimation';
import useOpenQuiz from '../hooks/quiz/useOpenQuiz';
import useSaveAnswer from '../hooks/quiz/useSaveAnswer';
import useSubmitQuiz from '../hooks/quiz/useSubmitQuiz';

/**
 * Quiz Taking Page
 *
 * Full-screen quiz experience with:
 * - Auto-save on answer selection
 * - Previous/Next navigation
 * - Submit quiz
 * - Results display with badge unlock animation
 *
 * Route: /quiz/:templateId
 * Protected: Yes (customer role)
 */
function QuizTakingPage() {
  const { templateId } = useParams();
  const navigate = useNavigate();

  const openQuiz = useOpenQuiz();
  const saveAnswer = useSaveAnswer();
  const submitQuiz = useSubmitQuiz();

  const [quizData, setQuizData] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [quizResults, setQuizResults] = useState(null);
  const [showBadgeAnimation, setShowBadgeAnimation] = useState(false);

  // Open quiz on mount
  useEffect(() => {
    const loadQuiz = async () => {
      try {
        const data = await openQuiz.mutateAsync(templateId);
        setQuizData(data);
      } catch (error) {
        console.error('Failed to load quiz:', error);
      }
    };

    if (templateId) {
      loadQuiz();
    }
  }, [templateId]);

  const currentQuestion = quizData?.questions?.[currentQuestionIndex];

  const handleAnswerChange = async (answer) => {
    if (!currentQuestion || !quizData) return;

    // Use questionNo instead of questionId (backend uses questionNo)
    const questionNo = currentQuestion.questionNo || currentQuestion.questionId;

    // Update local state
    setAnswers((prev) => ({
      ...prev,
      [questionNo]: answer,
    }));

    // Auto-save to backend
    try {
      await saveAnswer.mutateAsync({
        attemptId: quizData.attemptId,
        questionNo: questionNo,
        answer,
      });
    } catch (error) {
      console.error('Failed to save answer:', error);
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1);
    }
  };

  const handleNext = () => {
    if (currentQuestionIndex < quizData.questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    }
  };

  const handleSubmit = async () => {
    if (!quizData) return;

    // Check if all required questions are answered
    // Use questionNo if available, fallback to questionId for backward compatibility
    const unansweredRequired = quizData.questions.filter(
      (q) => {
        const questionNo = q.questionNo || q.questionId;
        return q.isRequired && !answers[questionNo];
      }
    );

    if (unansweredRequired.length > 0) {
      alert('Vui lòng trả lời tất cả các câu hỏi bắt buộc');
      return;
    }

    try {
      const results = await submitQuiz.mutateAsync(quizData.attemptId);
      setQuizResults(results);

      // Show badge animation if badges unlocked
      if (results.newBadgesUnlocked && results.newBadgesUnlocked.length > 0) {
        setShowBadgeAnimation(true);
      }
    } catch (error) {
      console.error('Failed to submit quiz:', error);
    }
  };

  // Loading state
  if (openQuiz.isPending) {
    return (
      <Layout>
        <Box className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
          <Container maxWidth="md" className="py-8">
            <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
              <Box textAlign="center">
                <CircularProgress size={60} />
                <Typography variant="h6" mt={2}>
                  Đang tải quiz...
                </Typography>
              </Box>
            </Box>
          </Container>
        </Box>
      </Layout>
    );
  }

  // Error state
  if (openQuiz.isError || !quizData) {
    return (
      <Layout>
        <Box className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
          <Container maxWidth="md" className="py-8">
            <Alert severity="error" sx={{ mb: 2 }}>
              Không thể tải quiz. Vui lòng thử lại sau.
            </Alert>
            <Button variant="contained" onClick={() => navigate('/dashboard')}>
              Về trang chủ
            </Button>
          </Container>
        </Box>
      </Layout>
    );
  }

  // Show results after submission
  if (quizResults) {
    return (
      <Layout>
        <Box className="min-h-screen bg-gradient-to-b from-green-50 to-white">
          <Container maxWidth="md" className="py-8">
            <QuizResults
              results={quizResults}
              onShowBadges={() => setShowBadgeAnimation(true)}
            />

            {/* Badge Unlock Animation */}
            <BadgeUnlockAnimation
              open={showBadgeAnimation}
              onClose={() => setShowBadgeAnimation(false)}
              badges={quizResults.newBadgesUnlocked || []}
            />
          </Container>
        </Box>
      </Layout>
    );
  }

  // Quiz taking UI
  const isLastQuestion = currentQuestionIndex === quizData.questions.length - 1;

  return (
    <Layout>
      <Box className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
        <Container maxWidth="md" className="py-8">
          {/* Header */}
          <Box display="flex" alignItems="center" gap={2} mb={4}>
            <QuizIcon className="text-blue-600" style={{ fontSize: 48 }} />
            <Box>
              <Typography variant="h4" className="font-bold">
                {quizData.quizName}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Tổng số câu hỏi: {quizData.totalQuestions}
              </Typography>
            </Box>
          </Box>

          {/* Progress */}
          <QuizProgress
            currentQuestion={currentQuestionIndex}
            totalQuestions={quizData.questions.length}
          />

          {/* Question */}
          <QuizQuestion
            question={currentQuestion}
            answer={answers[currentQuestion.questionNo || currentQuestion.questionId]}
            onAnswerChange={handleAnswerChange}
          />

          {/* Auto-save indicator */}
          {saveAnswer.isPending && (
            <Box display="flex" alignItems="center" gap={1} mb={2}>
              <CircularProgress size={16} />
              <Typography variant="caption" color="text.secondary">
                Đang lưu...
              </Typography>
            </Box>
          )}

          {/* Navigation */}
          <Card>
            <CardContent>
              <Box display="flex" justifyContent="space-between" alignItems="center">
                <Button
                  variant="outlined"
                  startIcon={<NavigateBefore />}
                  onClick={handlePrevious}
                  disabled={currentQuestionIndex === 0}
                >
                  Câu trước
                </Button>

                {isLastQuestion ? (
                  <Button
                    variant="contained"
                    color="success"
                    startIcon={
                      submitQuiz.isPending ? (
                        <CircularProgress size={20} color="inherit" />
                      ) : (
                        <Send />
                      )
                    }
                    onClick={handleSubmit}
                    disabled={submitQuiz.isPending}
                  >
                    {submitQuiz.isPending ? 'Đang nộp bài...' : 'Nộp bài'}
                  </Button>
                ) : (
                  <Button
                    variant="contained"
                    endIcon={<NavigateNext />}
                    onClick={handleNext}
                  >
                    Câu tiếp theo
                  </Button>
                )}
              </Box>
            </CardContent>
          </Card>
        </Container>
      </Box>
    </Layout>
  );
}

export default QuizTakingPage;
