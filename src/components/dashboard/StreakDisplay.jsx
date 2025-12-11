import React from 'react';
import { Box, Card, CardContent, Typography, Skeleton } from '@mui/material';
import { LocalFireDepartment, EmojiEvents, ThumbUp } from '@mui/icons-material';

/**
 * Streak Display Component
 *
 * Shows current streak with flame icon and best streak.
 * Gradient background changes based on streak length.
 *
 * @param {Object} props
 * @param {Object} props.streakInfo - Streak data
 * @param {number} props.streakInfo.currentStreak - Current consecutive days
 * @param {number} props.streakInfo.daysWithoutSmoke - Total smoke-free days
 * @param {boolean} props.isLoading - Loading state
 */
export function StreakDisplay({ streakInfo, isLoading }) {
  if (isLoading) {
    return (
      <Card elevation={3}>
        <CardContent>
          <Skeleton variant="text" width="60%" height={40} />
          <Skeleton variant="circular" width={80} height={80} className="mx-auto my-4" />
          <Skeleton variant="text" width="80%" height={30} />
        </CardContent>
      </Card>
    );
  }

  if (!streakInfo) {
    return null;
  }

  const { currentStreak = 0, daysWithoutSmoke = 0 } = streakInfo;

  // Determine gradient color based on streak
  const getGradientClass = (streak) => {
    if (streak >= 30) return 'from-yellow-400 to-orange-500'; // Gold for 30+ days
    if (streak >= 7) return 'from-blue-400 to-indigo-500'; // Blue for 1 week+
    return 'from-green-400 to-emerald-500'; // Green for starting out
  };

  const gradientClass = getGradientClass(currentStreak);

  return (
    <Card elevation={3} sx={{ bgcolor: 'background.paper' }}>
      <CardContent className="p-6">
        {/* Header */}
        <Typography variant="h6" className="font-semibold mb-4">
          Streak hiện tại
        </Typography>

        {/* Main Streak Display */}
        <Box className="text-center py-4">
          <Box className="flex items-center justify-center gap-2 mb-2">
            <Typography variant="h1" className="font-bold" sx={{ fontSize: { xs: 48, md: 64 } }}>
              {currentStreak}
            </Typography>
            <LocalFireDepartment sx={{ fontSize: { xs: 48, md: 64 }, color: 'primary.main' }} />
          </Box>
          <Typography variant="body1" color="text.secondary">
            ngày không hút thuốc
          </Typography>
        </Box>

        {/* Additional Stats */}
        <Box className="mt-4">
          <Box className="flex items-center justify-center gap-2 mb-3">
            <EmojiEvents color="primary" fontSize="small" />
            <Typography variant="body2" color="text.secondary">
              Tổng số ngày không hút: <strong>{daysWithoutSmoke}</strong>
            </Typography>
          </Box>

          {/* Milestone Message */}
          {currentStreak > 0 && (
            <Box className="flex items-center justify-center gap-2">
              <ThumbUp color="primary" fontSize="small" />
              <Typography variant="body2" color="text.secondary">
                {currentStreak >= 30
                  ? 'Tuyệt vời! Bạn đã vượt qua 1 tháng!'
                  : currentStreak >= 7
                  ? 'Một tuần thành công! Tiếp tục phát huy!'
                  : 'Khởi đầu tốt! Hãy tiếp tục!'}
              </Typography>
            </Box>
          )}
        </Box>
      </CardContent>
    </Card>
  );
}

export default StreakDisplay;
