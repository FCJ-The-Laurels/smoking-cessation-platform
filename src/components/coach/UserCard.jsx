import React from 'react';
import {
  Card,
  CardContent,
  Box,
  Typography,
  Avatar,
  Chip,
  LinearProgress,
  IconButton,
  Tooltip,
} from '@mui/material';
import {
  Person,
  LocalFireDepartment,
  Visibility,
  Email,
  CalendarMonth,
} from '@mui/icons-material';

const statusColors = {
  ACTIVE: 'success',
  PAUSED: 'warning',
  COMPLETED: 'info',
};

const statusLabels = {
  ACTIVE: 'Đang hoạt động',
  PAUSED: 'Tạm dừng',
  COMPLETED: 'Hoàn thành',
};

/**
 * UserCard - Display user info in a card format
 *
 * @param {Object} props
 * @param {Object} props.user - User data
 * @param {Function} props.onViewProgress - Callback when view button is clicked
 */
function UserCard({ user, onViewProgress }) {
  const {
    fullName,
    email,
    avatarUrl,
    programStatus,
    currentDay,
    totalDays,
    progressPercent,
    currentStreak,
    joinedAt,
    planTemplateName,
  } = user;

  return (
    <Card
      sx={{
        height: '100%',
        transition: 'box-shadow 0.2s',
        '&:hover': {
          boxShadow: 4,
        },
      }}
    >
      <CardContent>
        {/* Header with avatar and status */}
        <Box display="flex" alignItems="flex-start" justifyContent="space-between" mb={2}>
          <Box display="flex" alignItems="center" gap={1.5}>
            <Avatar
              src={avatarUrl}
              sx={{ width: 48, height: 48, bgcolor: 'primary.main' }}
            >
              {fullName?.charAt(0) || <Person />}
            </Avatar>
            <Box>
              <Typography variant="subtitle1" fontWeight="600">
                {fullName}
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <Email fontSize="small" sx={{ fontSize: 14 }} />
                {email}
              </Typography>
            </Box>
          </Box>
          <Chip
            label={statusLabels[programStatus]}
            color={statusColors[programStatus]}
            size="small"
          />
        </Box>

        {/* Program info */}
        <Typography variant="body2" color="text.secondary" mb={1}>
          {planTemplateName}
        </Typography>

        {/* Progress bar */}
        <Box mb={2}>
          <Box display="flex" justifyContent="space-between" mb={0.5}>
            <Typography variant="caption" color="text.secondary">
              Ngày {currentDay}/{totalDays}
            </Typography>
            <Typography variant="caption" fontWeight="600">
              {progressPercent}%
            </Typography>
          </Box>
          <LinearProgress
            variant="determinate"
            value={progressPercent}
            sx={{ height: 8, borderRadius: 4 }}
          />
        </Box>

        {/* Stats row */}
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Box display="flex" gap={2}>
            {/* Streak */}
            <Tooltip title="Streak hiện tại">
              <Box display="flex" alignItems="center" gap={0.5}>
                <LocalFireDepartment
                  sx={{
                    fontSize: 18,
                    color: currentStreak > 0 ? 'orange' : 'text.disabled',
                  }}
                />
                <Typography
                  variant="body2"
                  fontWeight="600"
                  color={currentStreak > 0 ? 'text.primary' : 'text.disabled'}
                >
                  {currentStreak}
                </Typography>
              </Box>
            </Tooltip>

            {/* Join date */}
            <Tooltip title="Ngày tham gia">
              <Box display="flex" alignItems="center" gap={0.5}>
                <CalendarMonth sx={{ fontSize: 18, color: 'text.secondary' }} />
                <Typography variant="body2" color="text.secondary">
                  {new Date(joinedAt).toLocaleDateString('vi-VN')}
                </Typography>
              </Box>
            </Tooltip>
          </Box>

          {/* View button */}
          <Tooltip title="Xem chi tiết tiến độ">
            <IconButton
              size="small"
              color="primary"
              onClick={() => onViewProgress?.(user)}
            >
              <Visibility />
            </IconButton>
          </Tooltip>
        </Box>
      </CardContent>
    </Card>
  );
}

export default UserCard;
