import React from 'react';
import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Button,
  Avatar,
  Box,
  Chip,
  LinearProgress,
} from '@mui/material';
import {
  Person as PersonIcon,
  CheckCircle as CheckIcon,
  People as PeopleIcon,
} from '@mui/icons-material';

/**
 * Coach Card Component
 * Displays coach information with selection button
 *
 * @param {object} props
 * @param {object} props.coach - Coach data
 * @param {boolean} props.selected - Is this coach selected
 * @param {function} props.onSelect - Callback when coach is selected
 * @param {boolean} props.disabled - Disable selection
 */
export const CoachCard = ({ coach, selected = false, onSelect, disabled = false }) => {
  const {
    id,
    name,
    email,
    specialization,
    bio,
    currentUserCount = 0,
    maxUsers = 3,
    avatarUrl,
    yearsOfExperience,
    successRate,
  } = coach;

  // Calculate availability percentage
  const availabilityPercent = (currentUserCount / maxUsers) * 100;

  // Determine if coach is full
  const isFull = currentUserCount >= maxUsers;

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        border: selected ? 2 : 1,
        borderColor: selected ? 'primary.main' : 'divider',
        transition: 'all 0.3s ease',
        '&:hover': {
          transform: disabled || isFull ? 'none' : 'translateY(-4px)',
          boxShadow: disabled || isFull ? 1 : 4,
        },
        opacity: isFull ? 0.6 : 1,
      }}
    >
      {selected && (
        <Box
          sx={{
            position: 'absolute',
            top: 8,
            right: 8,
            zIndex: 1,
          }}
        >
          <CheckIcon color="primary" sx={{ fontSize: 32 }} />
        </Box>
      )}

      <CardContent sx={{ flexGrow: 1 }}>
        {/* Coach Avatar and Basic Info */}
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Avatar
            src={avatarUrl}
            alt={name}
            sx={{
              width: 60,
              height: 60,
              mr: 2,
              bgcolor: 'primary.main',
            }}
          >
            <PersonIcon sx={{ fontSize: 32 }} />
          </Avatar>
          <Box sx={{ flexGrow: 1 }}>
            <Typography variant="h6" component="div" gutterBottom>
              {name}
            </Typography>
            {specialization && (
              <Typography variant="body2" color="text.secondary">
                {specialization}
              </Typography>
            )}
          </Box>
        </Box>

        {/* Bio */}
        {bio && (
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            {bio}
          </Typography>
        )}

        {/* Stats */}
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
          {yearsOfExperience && (
            <Chip
              label={`${yearsOfExperience} năm kinh nghiệm`}
              size="small"
              variant="outlined"
            />
          )}
          {successRate && (
            <Chip
              label={`${successRate}% thành công`}
              size="small"
              variant="outlined"
              color="success"
            />
          )}
        </Box>

        {/* Availability */}
        <Box sx={{ mt: 'auto' }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
            <Typography variant="body2" color="text.secondary" sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <PeopleIcon fontSize="small" />
              Số lượng học viên
            </Typography>
            <Typography variant="body2" fontWeight="bold" color={isFull ? 'error' : 'primary'}>
              {currentUserCount}/{maxUsers}
            </Typography>
          </Box>
          <LinearProgress
            variant="determinate"
            value={availabilityPercent}
            sx={{
              height: 8,
              borderRadius: 4,
              bgcolor: 'action.hover',
              '& .MuiLinearProgress-bar': {
                bgcolor: isFull ? 'error.main' : 'primary.main',
              },
            }}
          />
          {isFull && (
            <Typography variant="caption" color="error" sx={{ mt: 0.5, display: 'block' }}>
              Coach đã đủ số lượng học viên
            </Typography>
          )}
        </Box>
      </CardContent>

      <CardActions>
        <Button
          fullWidth
          variant={selected ? 'contained' : 'outlined'}
          onClick={() => onSelect(coach)}
          disabled={disabled || isFull}
          startIcon={selected ? <CheckIcon /> : null}
        >
          {selected ? 'Đã chọn' : isFull ? 'Không khả dụng' : 'Chọn coach'}
        </Button>
      </CardActions>
    </Card>
  );
};
