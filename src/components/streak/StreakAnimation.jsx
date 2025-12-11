import React from 'react';
import { Box } from '@mui/material';
import { motion } from 'framer-motion';
import { Whatshot } from '@mui/icons-material';

/**
 * Streak Animation Component
 *
 * Animated flame icon for streak milestones
 *
 * @param {Object} props
 * @param {number} props.streak - Current streak number
 */
export function StreakAnimation({ streak }) {
  return (
    <Box display="flex" justifyContent="center">
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 10, -10, 0],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          repeatType: 'reverse',
        }}
      >
        <Whatshot
          sx={{
            fontSize: 60,
            color: streak > 0 ? '#ff6b6b' : '#cccccc',
          }}
        />
      </motion.div>
    </Box>
  );
}

export default StreakAnimation;
