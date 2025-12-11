import React from 'react';
import {
  MenuBook,
  PlayCircle,
  Headphones,
  Quiz,
} from '@mui/icons-material';
import { Box } from '@mui/material';

/**
 * Task Type Icon Component
 *
 * Displays icon for different task types with color coding
 *
 * Task Types:
 * - READ: 📖 Book icon (blue)
 * - WATCH: 🎥 Play icon (red)
 * - LISTEN: 🎧 Headphones icon (purple)
 * - QUIZ: 📝 Quiz icon (green)
 *
 * @param {Object} props
 * @param {string} props.type - Task type (READ | WATCH | LISTEN | QUIZ)
 * @param {number} props.size - Icon size in pixels (default: 40)
 * @param {boolean} props.showBackground - Show circular background (default: true)
 */
export function TaskTypeIcon({ type, size = 40, showBackground = true }) {
  const getIconConfig = () => {
    switch (type) {
      case 'READ':
        return {
          icon: MenuBook,
          color: '#1976d2', // Blue
          bgColor: '#e3f2fd',
        };
      case 'WATCH':
        return {
          icon: PlayCircle,
          color: '#d32f2f', // Red
          bgColor: '#ffebee',
        };
      case 'LISTEN':
        return {
          icon: Headphones,
          color: '#7b1fa2', // Purple
          bgColor: '#f3e5f5',
        };
      case 'QUIZ':
        return {
          icon: Quiz,
          color: '#388e3c', // Green
          bgColor: '#e8f5e9',
        };
      default:
        return {
          icon: MenuBook,
          color: '#757575', // Gray
          bgColor: '#f5f5f5',
        };
    }
  };

  const { icon: Icon, color, bgColor } = getIconConfig();

  if (!showBackground) {
    return <Icon style={{ fontSize: size, color }} />;
  }

  return (
    <Box
      sx={{
        width: size * 1.5,
        height: size * 1.5,
        borderRadius: '50%',
        backgroundColor: bgColor,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Icon style={{ fontSize: size, color }} />
    </Box>
  );
}

export default TaskTypeIcon;
