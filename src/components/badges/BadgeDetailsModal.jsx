import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  Chip,
  LinearProgress,
} from '@mui/material';
import { Lock, CheckCircle, Share } from '@mui/icons-material';

/**
 * Badge Details Modal Component
 *
 * Shows detailed information about a badge:
 * - Earned: Show earned date, share option
 * - Locked: Show requirements, progress
 *
 * @param {Object} props
 * @param {Object} props.badge - Badge data
 * @param {boolean} props.open - Modal open state
 * @param {Function} props.onClose - Close handler
 */
export function BadgeDetailsModal({ badge, open, onClose }) {
  if (!badge) return null;

  const { name, icon, isLocked, earnedAt, description, progress, requirements } = badge;

  const formattedDate = earnedAt
    ? new Date(earnedAt).toLocaleDateString('vi-VN', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      })
    : null;

  const handleShare = () => {
    // Simple share functionality (could integrate with Web Share API)
    const shareText = `Tôi vừa nhận được huy hiệu "${name}" trong hành trình cai thuốc! 🎉`;

    if (navigator.share) {
      navigator.share({
        title: 'Huy hiệu mới',
        text: shareText,
      });
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(shareText);
      alert('Đã sao chép vào clipboard!');
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle className="text-center pb-2">
        <Box className="flex flex-col items-center">
          {/* Badge Icon */}
          <Typography
            variant="h1"
            className={`text-8xl mb-3 ${isLocked ? 'grayscale' : ''}`}
            style={{ filter: isLocked ? 'grayscale(100%)' : 'none' }}
          >
            {icon || '🏆'}
          </Typography>

          {/* Badge Name */}
          <Typography variant="h5" className="font-bold mb-2">
            {name}
          </Typography>

          {/* Status Chip */}
          {isLocked ? (
            <Chip
              label="Chưa mở khóa"
              color="default"
              icon={<Lock />}
              size="small"
            />
          ) : (
            <Chip
              label="Đã nhận"
              color="success"
              icon={<CheckCircle />}
              size="small"
            />
          )}
        </Box>
      </DialogTitle>

      <DialogContent className="pt-4">
        {/* Description */}
        <Typography variant="body1" className="mb-4 text-center">
          {description || 'Huy hiệu đặc biệt'}
        </Typography>

        {/* Earned Info */}
        {!isLocked && earnedAt && (
          <Box className="bg-green-50 p-4 rounded mb-4">
            <Typography variant="body2" color="text.secondary" className="mb-1">
              Ngày nhận
            </Typography>
            <Typography variant="body1" className="font-semibold">
              {formattedDate}
            </Typography>
          </Box>
        )}

        {/* Progress (for locked badges) */}
        {isLocked && progress && (
          <Box className="bg-gray-50 p-4 rounded mb-4">
            <Typography variant="body2" color="text.secondary" className="mb-2">
              Tiến độ
            </Typography>
            <LinearProgress
              variant="determinate"
              value={(progress.current / progress.target) * 100}
              className="h-3 rounded mb-2"
            />
            <Typography variant="body2" className="font-semibold">
              {progress.current} / {progress.target}
            </Typography>
          </Box>
        )}

        {/* Requirements (for locked badges) */}
        {isLocked && requirements && (
          <Box className="bg-blue-50 p-4 rounded">
            <Typography variant="body2" color="text.secondary" className="mb-2">
              Yêu cầu để mở khóa
            </Typography>
            <Typography variant="body2">{requirements}</Typography>
          </Box>
        )}
      </DialogContent>

      <DialogActions className="p-4">
        {!isLocked && (
          <Button
            onClick={handleShare}
            startIcon={<Share />}
            color="primary"
          >
            Chia sẻ
          </Button>
        )}
        <Button onClick={onClose} variant="outlined">
          Đóng
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default BadgeDetailsModal;
