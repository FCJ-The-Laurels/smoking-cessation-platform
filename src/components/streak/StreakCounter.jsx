import React from 'react';
import { Box, Typography, Card, CardContent } from '@mui/material';
import { Whatshot, EmojiEvents } from '@mui/icons-material';

/**
 * Streak Counter Component
 *
 * Displays current streak with flame icon and milestone messages
 *
 * Gradient backgrounds based on streak length:
 * - 0-6 days: Light green
 * - 7-29 days: Blue gradient
 * - 30+ days: Gold gradient
 *
 * @param {Object} props
 * @param {Object} props.streakData - Streak data object
 * @param {boolean} props.isLoading - Loading state
 */
export function StreakCounter({ streakData, isLoading }) {
  if (isLoading) {
    return (
      <Card>
        <CardContent>
          <Box display="flex" justifyContent="center" py={4}>
            <Typography>Đang tải...</Typography>
          </Box>
        </CardContent>
      </Card>
    );
  }

  if (!streakData) {
    return null;
  }

  const { currentStreak, bestStreak, daysWithoutSmoke } = streakData;

  // Determine gradient background based on streak
  const getGradientBackground = () => {
    if (currentStreak >= 30) {
      return 'linear-gradient(135deg, #f6d365 0%, #fda085 100%)'; // Gold
    }
    if (currentStreak >= 7) {
      return 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'; // Blue-purple
    }
    return 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)'; // Light green-pink
  };

  // Get milestone message
  const getMilestoneMessage = () => {
    if (currentStreak >= 365) {
      return '🎉 Một năm không khói thuốc! Xuất sắc!';
    }
    if (currentStreak >= 180) {
      return '🌟 Nửa năm không khói thuốc! Tuyệt vời!';
    }
    if (currentStreak >= 90) {
      return '💪 90 ngày! Bạn đang làm rất tốt!';
    }
    if (currentStreak >= 30) {
      return '🏆 Một tháng! Tiếp tục phát huy!';
    }
    if (currentStreak >= 7) {
      return '🔥 Một tuần! Bạn rất mạnh mẽ!';
    }
    if (currentStreak >= 1) {
      return '👍 Tiếp tục duy trì!';
    }
    return 'Bắt đầu hành trình của bạn!';
  };

  return (
    <Card
      sx={{
        background: getGradientBackground(),
        color: 'white',
      }}
    >
      <CardContent>
        <Box textAlign="center" py={3}>
          {/* Flame Icon */}
          <Whatshot
            sx={{
              fontSize: 80,
              color: currentStreak > 0 ? '#ff6b6b' : '#cccccc',
              mb: 2,
            }}
          />

          {/* Current Streak */}
          <Typography variant="h2" className="font-bold" mb={1}>
            {currentStreak}
          </Typography>
          <Typography variant="h6" mb={3}>
            ngày không hút thuốc
          </Typography>

          {/* Milestone Message */}
          <Typography variant="body1" mb={3}>
            {getMilestoneMessage()}
          </Typography>

          {/* Best Streak */}
          {bestStreak > currentStreak && (
            <Box
              display="flex"
              alignItems="center"
              justifyContent="center"
              gap={1}
              sx={{
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                borderRadius: 2,
                p: 1.5,
                backdropFilter: 'blur(10px)',
              }}
            >
              <EmojiEvents sx={{ fontSize: 24 }} />
              <Typography variant="body2">
                Kỷ lục của bạn: {bestStreak} ngày
              </Typography>
            </Box>
          )}
        </Box>
      </CardContent>
    </Card>
  );
}

export default StreakCounter;
