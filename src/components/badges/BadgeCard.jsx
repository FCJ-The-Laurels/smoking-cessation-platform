import React from 'react';
import { Card, CardContent, Typography, Box, LinearProgress } from '@mui/material';
import { Lock } from '@mui/icons-material';

/**
 * Badge Card Component
 *
 * Displays a single badge (earned or locked).
 * - Earned: Full color, shows earned date
 * - Locked: Grayscale with lock overlay, shows progress if available
 *
 * @param {Object} props
 * @param {Object} props.badge - Badge data
 * @param {string} props.badge.id - Badge ID
 * @param {string} props.badge.name - Badge name
 * @param {string} props.badge.icon - Icon (emoji or URL)
 * @param {boolean} props.badge.isLocked - Whether badge is locked
 * @param {string} props.badge.earnedAt - ISO-8601 datetime (for earned badges)
 * @param {string} props.badge.description - Badge description
 * @param {Object} props.badge.progress - Progress toward unlocking (optional)
 * @param {Function} props.onClick - Click handler
 */
export function BadgeCard({ badge, onClick }) {
  const { name, icon, isLocked, earnedAt, description, progress } = badge;

  const formattedDate = earnedAt
    ? new Date(earnedAt).toLocaleDateString('vi-VN', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      })
    : null;

  return (
    <Card
      elevation={isLocked ? 1 : 3}
      className={`cursor-pointer transition-all hover:shadow-lg ${
        isLocked ? 'opacity-60' : ''
      }`}
      onClick={onClick}
    >
      <CardContent className="p-4 text-center">
        {/* Badge Icon */}
        <Box className="relative mb-3">
          <Typography
            variant="h1"
            className={`text-6xl ${isLocked ? 'grayscale' : ''}`}
            style={{ filter: isLocked ? 'grayscale(100%)' : 'none' }}
          >
            {icon || '🏆'}
          </Typography>
          {isLocked && (
            <Box className="absolute inset-0 flex items-center justify-center">
              <Lock className="text-gray-600" style={{ fontSize: 40 }} />
            </Box>
          )}
        </Box>

        {/* Badge Name */}
        <Typography
          variant="h6"
          className={`font-bold mb-1 ${isLocked ? 'text-gray-500' : 'text-gray-900'}`}
        >
          {name}
        </Typography>

        {/* Description */}
        <Typography
          variant="body2"
          color="text.secondary"
          className="mb-2 h-10 overflow-hidden"
        >
          {description || 'Huy hiệu đặc biệt'}
        </Typography>

        {/* Earned Date or Progress */}
        {!isLocked && earnedAt ? (
          <Typography variant="caption" color="primary" className="font-semibold">
            Nhận ngày {formattedDate}
          </Typography>
        ) : isLocked && progress ? (
          <Box className="mt-3">
            <LinearProgress
              variant="determinate"
              value={(progress.current / progress.target) * 100}
              className="h-2 rounded mb-1"
            />
            <Typography variant="caption" color="text.secondary">
              {progress.current} / {progress.target}
            </Typography>
          </Box>
        ) : isLocked ? (
          <Typography variant="caption" color="text.secondary">
            Chưa mở khóa
          </Typography>
        ) : null}
      </CardContent>
    </Card>
  );
}

export default BadgeCard;
