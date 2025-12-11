import React, { useState } from 'react';
import {
  Card,
  CardContent,
  Typography,
  Button,
  Box,
  Chip,
  CircularProgress,
} from '@mui/material';
import { CheckCircle, AccessTime, SkipNext } from '@mui/icons-material';
import TaskTypeIcon from './TaskTypeIcon';
import useCompleteTask from '../../hooks/daily-tasks/useCompleteTask';
import useSkipTask from '../../hooks/daily-tasks/useSkipTask';

/**
 * Task Card Component
 *
 * Displays individual task with status and actions
 *
 * Task statuses:
 * - PENDING: Not started (white bg, blue border)
 * - COMPLETED: Finished (light green bg, checkmark)
 * - SKIPPED: Skipped (light gray bg, dashed border)
 *
 * @param {Object} props
 * @param {Object} props.task - Task object
 * @param {string} props.programId - Program ID
 * @param {Function} props.onViewContent - Callback to open content modal
 */
export function TaskCard({ task, programId, onViewContent }) {
  const completeTask = useCompleteTask();
  const skipTask = useSkipTask();
  const [isProcessing, setIsProcessing] = useState(false);

  const isPending = task.status === 'PENDING';
  const isCompleted = task.status === 'COMPLETED';
  const isSkipped = task.status === 'SKIPPED';

  const handleComplete = async () => {
    setIsProcessing(true);
    try {
      await completeTask.mutateAsync({
        programId,
        stepId: task.stepId,
      });
    } catch (error) {
      console.error('Failed to complete task:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSkip = async () => {
    // Show confirmation (you can integrate with a dialog component later)
    const confirmed = window.confirm(
      'Bỏ qua bài tập này có thể ảnh hưởng đến tiến độ huy hiệu. Bạn có chắc chắn?'
    );

    if (!confirmed) return;

    setIsProcessing(true);
    try {
      await skipTask.mutateAsync({
        programId,
        stepId: task.stepId,
      });
    } catch (error) {
      console.error('Failed to skip task:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleStartTask = () => {
    if (task.stepType === 'QUIZ') {
      // Navigate to quiz page (implement later in Phase 5)
      console.log('Navigate to quiz:', task.contentModuleCode);
    } else {
      // Open content modal
      onViewContent(task);
    }
  };

  // Card styling based on status
  const getCardStyle = () => {
    if (isCompleted) {
      return {
        backgroundColor: '#e8f5e9',
        borderLeft: '4px solid #4caf50',
      };
    }
    if (isSkipped) {
      return {
        backgroundColor: '#f5f5f5',
        borderLeft: '4px dashed #9e9e9e',
      };
    }
    return {
      backgroundColor: '#fff',
      borderLeft: '4px solid #1976d2',
    };
  };

  return (
    <Card sx={{ ...getCardStyle(), mb: 2 }}>
      <CardContent>
        <Box display="flex" alignItems="flex-start" gap={2}>
          {/* Task Type Icon */}
          <TaskTypeIcon type={task.stepType} size={32} />

          {/* Task Info */}
          <Box flex={1}>
            <Box display="flex" alignItems="center" gap={1} mb={1}>
              <Typography variant="h6" className="font-semibold">
                {task.title}
              </Typography>
              {isCompleted && (
                <Chip
                  icon={<CheckCircle />}
                  label="Hoàn thành"
                  color="success"
                  size="small"
                />
              )}
              {isSkipped && (
                <Chip label="Đã bỏ qua" color="default" size="small" />
              )}
            </Box>

            <Typography variant="body2" color="text.secondary" mb={1}>
              {task.description}
            </Typography>

            <Box display="flex" alignItems="center" gap={1} mb={2}>
              <AccessTime fontSize="small" color="action" />
              <Typography variant="caption" color="text.secondary">
                Thời gian ước tính: {task.estimatedMinutes} phút
              </Typography>
            </Box>

            {/* Completion timestamp */}
            {isCompleted && task.completedAt && (
              <Typography variant="caption" color="text.secondary">
                Hoàn thành lúc:{' '}
                {new Date(task.completedAt).toLocaleString('vi-VN')}
              </Typography>
            )}

            {/* Actions */}
            {isPending && (
              <Box display="flex" gap={1} mt={2}>
                <Button
                  variant="contained"
                  size="small"
                  onClick={handleStartTask}
                  disabled={isProcessing}
                >
                  Bắt đầu
                </Button>
                <Button
                  variant="outlined"
                  size="small"
                  startIcon={
                    isProcessing ? <CircularProgress size={16} /> : <SkipNext />
                  }
                  onClick={handleSkip}
                  disabled={isProcessing}
                >
                  Bỏ qua
                </Button>
              </Box>
            )}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}

export default TaskCard;
