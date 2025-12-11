import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Typography,
  CircularProgress,
  Alert,
  IconButton,
} from '@mui/material';
import { Close, CheckCircle } from '@mui/icons-material';
import useContentModule from '../../hooks/daily-tasks/useContentModule';
import useCompleteTask from '../../hooks/daily-tasks/useCompleteTask';
import TaskTypeIcon from './TaskTypeIcon';
import ContentRenderer from './content/ContentRenderer';

/**
 * Task Content Modal Component
 *
 * Displays task content based on type:
 * - READ: Markdown-rendered text
 * - WATCH: Embedded YouTube video
 * - LISTEN: Audio player
 *
 * @param {Object} props
 * @param {boolean} props.open - Modal open state
 * @param {Function} props.onClose - Close callback
 * @param {Object} props.task - Task object
 * @param {string} props.programId - Program ID
 */
export function TaskContentModal({ open, onClose, task, programId }) {
  const { data: content, isLoading, isError } = useContentModule(
    task?.contentModuleCode,
    { enabled: open && !!task?.contentModuleCode }
  );
  const completeTask = useCompleteTask();

  const handleComplete = async () => {
    try {
      await completeTask.mutateAsync({
        programId,
        stepId: task.stepId,
      });
      onClose();
    } catch (error) {
      console.error('Failed to complete task:', error);
    }
  };

  const renderContent = () => {
    // Always show task description first (if available)
    const descriptionSection = task.description && (
      <Box mb={3}>
        <Typography variant="body1" color="text.primary" sx={{ whiteSpace: 'pre-wrap' }}>
          {task.description}
        </Typography>
      </Box>
    );

    if (isLoading) {
      return (
        <Box>
          {descriptionSection}
          <Box display="flex" justifyContent="center" py={4}>
            <CircularProgress />
            <Typography variant="body2" color="text.secondary" ml={2}>
              Đang tải nội dung chi tiết...
            </Typography>
          </Box>
        </Box>
      );
    }

    if (isError) {
      return (
        <Box>
          {descriptionSection}
          <Alert severity="warning" sx={{ mt: 2 }}>
            Không thể tải nội dung bổ sung. Bạn vẫn có thể hoàn thành bài tập dựa trên mô tả trên.
          </Alert>
        </Box>
      );
    }

    // Get moduleType from content.type (backend returns TASK, AUDIO, EDU, WARM directly)
    // Fallback to inferring from contentModuleCode if content not loaded yet
    const getModuleType = () => {
      // Backend API returns type directly: TASK, AUDIO, EDU, WARM
      if (content?.type) {
        return content.type; // Already in correct format
      }
      
      // Fallback: Try to infer from contentModuleCode prefix
      // Format: TASK_D1, AUDIO_D1, EDU_D1, WARM_D1
      if (task?.contentModuleCode) {
        const code = task.contentModuleCode.toUpperCase();
        if (code.startsWith('TASK_')) return 'TASK';
        if (code.startsWith('AUDIO_')) return 'AUDIO';
        if (code.startsWith('EDU_')) return 'EDU';
        if (code.startsWith('WARM_')) return 'WARM';
      }
      
      // Last fallback: try from task.stepType (legacy support)
      if (task?.stepType) {
        const typeMap = {
          READ: 'EDU',
          WATCH: 'AUDIO',
          LISTEN: 'AUDIO',
          QUIZ: 'TASK',
          JOURNAL: 'TASK',
        };
        return typeMap[task.stepType] || task.stepType;
      }
      
      return 'EDU'; // Default fallback
    };

    const moduleType = getModuleType();

    // Get payload from content.payload (backend returns JSONB directly)
    const getPayload = () => {
      // Backend API returns payload as JSONB object directly
      if (content?.payload && typeof content.payload === 'object') {
        return content.payload;
      }
      
      // Legacy format support: construct payload from old API structure
      if (content) {
        // Old format: content.mediaUrl for videos/audio
        if (content.mediaUrl) {
          if (content.type === 'READ' || moduleType === 'EDU') {
            return { read: content.mediaUrl };
          }
          if (content.type === 'WATCH' || content.type === 'LISTEN' || moduleType === 'AUDIO') {
            return { watch: content.mediaUrl };
          }
        }
        
        // Old format: content.content for markdown text
        if (content.content) {
          return { read: content.content };
        }
      }
      
      // Final fallback: empty payload
      return {};
    };

    const payload = getPayload();

    // Debug logging
    console.log('[TaskContentModal] Debug:', {
      taskContentModuleCode: task?.contentModuleCode,
      contentFromAPI: content,
      moduleType,
      payload,
      taskStepType: task?.stepType,
      hasPayload: !!payload && Object.keys(payload).length > 0,
    });

    // Always render ContentRenderer if we have moduleType (even without API content)
    // This allows rendering based on contentModuleCode inference
    if (moduleType && (payload && Object.keys(payload).length > 0 || task?.contentModuleCode)) {
      return (
        <Box>
          {descriptionSection}
          <ContentRenderer
            moduleType={moduleType}
            payload={payload}
            onComplete={(result) => {
              console.log('Content completed:', result);
              // Optionally auto-complete task when quiz/journal is submitted
            }}
          />
        </Box>
      );
    }

    // Fallback: No content available
    if (!content && !task.contentModuleCode) {
      return descriptionSection || (
        <Typography variant="body2" color="text.secondary">
          Hoàn thành bài tập này để tiếp tục hành trình cai thuốc.
        </Typography>
      );
    }

    // Still render ContentRenderer even with empty payload (will show warning)
    return (
      <Box>
        {descriptionSection}
        <ContentRenderer
          moduleType={moduleType}
          payload={payload}
          onComplete={(result) => {
            console.log('Content completed:', result);
          }}
        />
      </Box>
    );
  };

  if (!task) return null;

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>
        <Box display="flex" alignItems="center" justifyContent="space-between">
          <Box display="flex" alignItems="center" gap={2}>
            <TaskTypeIcon type={task.stepType} size={32} />
            <Box>
              <Typography variant="h6">{task.title}</Typography>
              <Typography variant="caption" color="text.secondary">
                Thời gian ước tính: {task.estimatedMinutes} phút
              </Typography>
            </Box>
          </Box>
          <IconButton onClick={onClose}>
            <Close />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent dividers>{renderContent()}</DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Đóng</Button>
        <Button
          variant="contained"
          startIcon={
            completeTask.isPending ? (
              <CircularProgress size={16} />
            ) : (
              <CheckCircle />
            )
          }
          onClick={handleComplete}
          disabled={completeTask.isPending}
        >
          {completeTask.isPending ? 'Đang xử lý...' : 'Đánh dấu hoàn thành'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default TaskContentModal;
