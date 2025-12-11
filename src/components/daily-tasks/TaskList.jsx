import React, { useState } from 'react';
import {
  Box,
  Typography,
  LinearProgress,
  Alert,
  Skeleton,
} from '@mui/material';
import TaskCard from './TaskCard';
import TaskContentModal from './TaskContentModal';

/**
 * Task List Component
 *
 * Displays tasks grouped by status with progress tracking
 *
 * Layout:
 * - Progress bar showing completion percentage
 * - Task counts (X/Y tasks completed)
 * - Tasks grouped by status (PENDING, COMPLETED, SKIPPED)
 *
 * @param {Object} props
 * @param {Array} props.tasks - List of tasks
 * @param {string} props.programId - Program ID
 * @param {number} props.dayNumber - Current day number
 * @param {boolean} props.isLoading - Loading state
 */
export function TaskList({ tasks, programId, dayNumber, isLoading }) {
  const [selectedTask, setSelectedTask] = useState(null);

  if (isLoading) {
    return (
      <Box>
        {[...Array(3)].map((_, index) => (
          <Skeleton
            key={index}
            variant="rectangular"
            height={120}
            sx={{ mb: 2, borderRadius: 1 }}
          />
        ))}
      </Box>
    );
  }

  if (!tasks || tasks.length === 0) {
    return (
      <Alert severity="info">
        Không có bài tập nào cho hôm nay. Hãy nghỉ ngơi và quay lại vào ngày mai!
      </Alert>
    );
  }

  // Calculate progress
  const pendingTasks = tasks.filter((t) => t.status === 'PENDING');
  const completedTasks = tasks.filter((t) => t.status === 'COMPLETED');
  const skippedTasks = tasks.filter((t) => t.status === 'SKIPPED');
  const totalTasks = tasks.length;
  const completionPercentage = totalTasks > 0
    ? Math.round((completedTasks.length / totalTasks) * 100)
    : 0;

  return (
    <Box>
      {/* Progress Header */}
      <Box mb={4}>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
          <Typography variant="h6" className="font-semibold">
            Ngày {dayNumber} - Bài tập hôm nay
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {completedTasks.length}/{totalTasks} hoàn thành
          </Typography>
        </Box>
        <LinearProgress
          variant="determinate"
          value={completionPercentage}
          sx={{
            height: 8,
            borderRadius: 1,
            backgroundColor: '#e0e0e0',
            '& .MuiLinearProgress-bar': {
              backgroundColor: '#4caf50',
            },
          }}
        />
        <Typography variant="caption" color="text.secondary" mt={0.5} display="block">
          {completionPercentage}% hoàn thành
        </Typography>
      </Box>

      {/* Pending Tasks */}
      {pendingTasks.length > 0 && (
        <Box mb={3}>
          <Typography
            variant="subtitle1"
            className="font-semibold"
            sx={{ mb: 2, color: '#1976d2' }}
          >
            Chưa hoàn thành ({pendingTasks.length})
          </Typography>
          {pendingTasks.map((task) => (
            <TaskCard
              key={task.stepId}
              task={task}
              programId={programId}
              onViewContent={setSelectedTask}
            />
          ))}
        </Box>
      )}

      {/* Completed Tasks */}
      {completedTasks.length > 0 && (
        <Box mb={3}>
          <Typography
            variant="subtitle1"
            className="font-semibold"
            sx={{ mb: 2, color: '#4caf50' }}
          >
            Đã hoàn thành ({completedTasks.length})
          </Typography>
          {completedTasks.map((task) => (
            <TaskCard
              key={task.stepId}
              task={task}
              programId={programId}
              onViewContent={setSelectedTask}
            />
          ))}
        </Box>
      )}

      {/* Skipped Tasks */}
      {skippedTasks.length > 0 && (
        <Box mb={3}>
          <Typography
            variant="subtitle1"
            className="font-semibold"
            sx={{ mb: 2, color: '#9e9e9e' }}
          >
            Đã bỏ qua ({skippedTasks.length})
          </Typography>
          {skippedTasks.map((task) => (
            <TaskCard
              key={task.stepId}
              task={task}
              programId={programId}
              onViewContent={setSelectedTask}
            />
          ))}
        </Box>
      )}

      {/* Content Modal */}
      <TaskContentModal
        open={!!selectedTask}
        onClose={() => setSelectedTask(null)}
        task={selectedTask}
        programId={programId}
      />
    </Box>
  );
}

export default TaskList;
