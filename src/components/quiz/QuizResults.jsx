import React from 'react';
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  LinearProgress,
  Alert,
} from '@mui/material';
import { CheckCircle, EmojiEvents, Home } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

/**
 * Quiz Results Component
 *
 * Displays quiz results with score, feedback, and badges
 *
 * @param {Object} props
 * @param {Object} props.results - Quiz results object
 * @param {Function} props.onShowBadges - Callback to show badge animation
 */
export function QuizResults({ results, onShowBadges }) {
  const navigate = useNavigate();

  if (!results) return null;

  const { score, totalPoints, passed, feedback, newBadgesUnlocked } = results;
  const scorePercentage = totalPoints > 0 ? Math.round((score / totalPoints) * 100) : 0;

  return (
    <Box>
      {/* Success/Failure Banner */}
      {passed ? (
        <Alert
          severity="success"
          icon={<CheckCircle fontSize="large" />}
          sx={{ mb: 3, fontSize: '1.1rem' }}
        >
          Hoàn thành quiz thành công!
        </Alert>
      ) : (
        <Alert severity="info" sx={{ mb: 3, fontSize: '1.1rem' }}>
          Cảm ơn bạn đã hoàn thành quiz!
        </Alert>
      )}

      {/* Score Card */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="h5" className="font-bold" mb={2} textAlign="center">
            Kết quả
          </Typography>

          <Box mb={3}>
            <Typography variant="h2" className="font-bold" textAlign="center" color="primary">
              {score}/{totalPoints}
            </Typography>
            <Typography variant="body1" textAlign="center" color="text.secondary">
              {scorePercentage}%
            </Typography>
          </Box>

          <LinearProgress
            variant="determinate"
            value={scorePercentage}
            sx={{
              height: 10,
              borderRadius: 1,
              backgroundColor: '#e0e0e0',
              '& .MuiLinearProgress-bar': {
                backgroundColor: passed ? '#4caf50' : '#1976d2',
              },
            }}
          />
        </CardContent>
      </Card>

      {/* Feedback */}
      {feedback && (
        <Card sx={{ mb: 3 }}>
          <CardContent>
            <Typography variant="h6" className="font-semibold" mb={1}>
              Nhận xét
            </Typography>
            <Typography variant="body1" color="text.secondary">
              {feedback}
            </Typography>
          </CardContent>
        </Card>
      )}

      {/* New Badges */}
      {newBadgesUnlocked && newBadgesUnlocked.length > 0 && (
        <Card sx={{ mb: 3, bgcolor: '#fff3e0' }}>
          <CardContent>
            <Box display="flex" alignItems="center" gap={1} mb={2}>
              <EmojiEvents sx={{ color: '#ffa726' }} />
              <Typography variant="h6" className="font-semibold">
                Huy hiệu mới!
              </Typography>
            </Box>
            <Typography variant="body2" color="text.secondary" mb={2}>
              Bạn đã mở khóa {newBadgesUnlocked.length} huy hiệu mới
            </Typography>
            <Button
              variant="contained"
              color="warning"
              onClick={onShowBadges}
              fullWidth
            >
              Xem huy hiệu
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Actions */}
      <Box display="flex" gap={2} justifyContent="center">
        <Button
          variant="outlined"
          startIcon={<Home />}
          onClick={() => navigate('/dashboard')}
        >
          Về trang chủ
        </Button>
        <Button
          variant="contained"
          startIcon={<EmojiEvents />}
          onClick={() => navigate('/badges')}
        >
          Xem huy hiệu
        </Button>
      </Box>
    </Box>
  );
}

export default QuizResults;
