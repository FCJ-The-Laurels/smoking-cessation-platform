import React from 'react';
import {
  Dialog,
  DialogContent,
  Box,
  Typography,
  Button,
} from '@mui/material';
import { motion } from 'framer-motion';
import { EmojiEvents } from '@mui/icons-material';

/**
 * Badge Unlock Animation Component
 *
 * Displays celebration animation when badges are unlocked
 *
 * @param {Object} props
 * @param {boolean} props.open - Dialog open state
 * @param {Function} props.onClose - Close callback
 * @param {Array} props.badges - Array of unlocked badges
 */
export function BadgeUnlockAnimation({ open, onClose, badges }) {
  if (!badges || badges.length === 0) return null;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
        },
      }}
    >
      <DialogContent>
        <Box
          display="flex"
          flexDirection="column"
          alignItems="center"
          justifyContent="center"
          py={4}
        >
          {/* Trophy Icon with Animation */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{
              type: 'spring',
              stiffness: 260,
              damping: 20,
            }}
          >
            <EmojiEvents sx={{ fontSize: 100, color: '#ffd700', mb: 2 }} />
          </motion.div>

          {/* Celebration Text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Typography variant="h4" className="font-bold" mb={1} textAlign="center">
              Chúc mừng!
            </Typography>
            <Typography variant="h6" mb={3} textAlign="center">
              Bạn đã mở khóa {badges.length} huy hiệu mới!
            </Typography>
          </motion.div>

          {/* Badge List */}
          <Box width="100%" mb={3}>
            {badges.map((badge, index) => (
              <motion.div
                key={badge.badgeId}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.2 }}
              >
                <Box
                  sx={{
                    backgroundColor: 'rgba(255, 255, 255, 0.2)',
                    borderRadius: 2,
                    p: 2,
                    mb: 2,
                    backdropFilter: 'blur(10px)',
                  }}
                >
                  <Box display="flex" alignItems="center" gap={2}>
                    <Typography variant="h3">{badge.badgeIcon}</Typography>
                    <Box>
                      <Typography variant="h6" className="font-semibold">
                        {badge.badgeName}
                      </Typography>
                      <Typography variant="body2">
                        {badge.description}
                      </Typography>
                    </Box>
                  </Box>
                </Box>
              </motion.div>
            ))}
          </Box>

          {/* Close Button */}
          <Button
            variant="contained"
            size="large"
            onClick={onClose}
            sx={{
              backgroundColor: 'white',
              color: '#667eea',
              '&:hover': {
                backgroundColor: '#f0f0f0',
              },
            }}
          >
            Tuyệt vời!
          </Button>
        </Box>
      </DialogContent>
    </Dialog>
  );
}

export default BadgeUnlockAnimation;
