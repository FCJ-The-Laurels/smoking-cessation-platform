import React from 'react';
import {
  Card,
  CardContent,
  Box,
  Typography,
  Chip,
  IconButton,
  Tooltip,
  Avatar,
} from '@mui/material';
import {
  Person,
  AccessTime,
  VideoCall,
  Edit,
  Delete,
  CheckCircle,
  Cancel,
} from '@mui/icons-material';
import { SESSION_TYPES, SESSION_STATUSES } from '../../mocks/coachMockData';

/**
 * SessionCard - Display a single session
 *
 * @param {Object} props
 * @param {Object} props.session - Session data
 * @param {Function} props.onEdit - Callback to edit session
 * @param {Function} props.onDelete - Callback to delete session
 * @param {Function} props.onComplete - Callback to mark as complete
 * @param {Function} props.onCancel - Callback to cancel session
 */
function SessionCard({ session, onEdit, onDelete, onComplete, onCancel }) {
  const {
    id,
    userName,
    userEmail,
    type,
    scheduledAt,
    duration,
    status,
    notes,
    meetingLink,
    completedNotes,
  } = session;

  const sessionType = SESSION_TYPES[type] || { label: type, color: 'default' };
  const sessionStatus = SESSION_STATUSES[status] || { label: status, color: 'default' };

  const scheduledDate = new Date(scheduledAt);
  const isUpcoming = scheduledDate > new Date() && status === 'SCHEDULED';
  const isPast = scheduledDate < new Date() || status !== 'SCHEDULED';

  return (
    <Card
      sx={{
        mb: 2,
        borderLeft: 4,
        borderColor: `${sessionType.color}.main`,
        opacity: status === 'CANCELLED' ? 0.6 : 1,
      }}
    >
      <CardContent>
        <Box display="flex" justifyContent="space-between" alignItems="flex-start">
          {/* Left side - Session info */}
          <Box flex={1}>
            {/* Header with type and status */}
            <Box display="flex" alignItems="center" gap={1} mb={1}>
              <Chip
                label={sessionType.label}
                color={sessionType.color}
                size="small"
              />
              <Chip
                label={sessionStatus.label}
                color={sessionStatus.color}
                size="small"
                variant="outlined"
              />
            </Box>

            {/* User info */}
            <Box display="flex" alignItems="center" gap={1} mb={1}>
              <Avatar sx={{ width: 24, height: 24, bgcolor: 'grey.400' }}>
                <Person sx={{ fontSize: 16 }} />
              </Avatar>
              <Typography variant="subtitle1" fontWeight="500">
                {userName}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                ({userEmail})
              </Typography>
            </Box>

            {/* Date and time */}
            <Box display="flex" alignItems="center" gap={2} mb={1}>
              <Box display="flex" alignItems="center" gap={0.5}>
                <AccessTime fontSize="small" color="action" />
                <Typography variant="body2">
                  {scheduledDate.toLocaleDateString('vi-VN', {
                    weekday: 'short',
                    day: '2-digit',
                    month: '2-digit',
                    year: 'numeric',
                  })}
                  {' lúc '}
                  {scheduledDate.toLocaleTimeString('vi-VN', {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </Typography>
              </Box>
              <Typography variant="body2" color="text.secondary">
                ({duration} phút)
              </Typography>
            </Box>

            {/* Meeting link */}
            {meetingLink && (
              <Box display="flex" alignItems="center" gap={0.5} mb={1}>
                <VideoCall fontSize="small" color="primary" />
                <Typography
                  variant="body2"
                  color="primary"
                  component="a"
                  href={meetingLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  sx={{ textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}
                >
                  Tham gia cuộc họp
                </Typography>
              </Box>
            )}

            {/* Notes */}
            {notes && (
              <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                {notes}
              </Typography>
            )}

            {/* Completed notes */}
            {completedNotes && (
              <Box sx={{ mt: 1, p: 1, bgcolor: 'success.lighter', borderRadius: 1 }}>
                <Typography variant="caption" color="success.dark" fontWeight="500">
                  Ghi chú sau buổi:
                </Typography>
                <Typography variant="body2" color="success.dark">
                  {completedNotes}
                </Typography>
              </Box>
            )}
          </Box>

          {/* Right side - Actions */}
          <Box display="flex" flexDirection="column" gap={0.5}>
            {isUpcoming && (
              <>
                <Tooltip title="Đánh dấu hoàn thành">
                  <IconButton
                    size="small"
                    color="success"
                    onClick={() => onComplete?.(session)}
                  >
                    <CheckCircle fontSize="small" />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Hủy buổi hẹn">
                  <IconButton
                    size="small"
                    color="warning"
                    onClick={() => onCancel?.(session)}
                  >
                    <Cancel fontSize="small" />
                  </IconButton>
                </Tooltip>
                <Tooltip title="Chỉnh sửa">
                  <IconButton
                    size="small"
                    color="primary"
                    onClick={() => onEdit?.(session)}
                  >
                    <Edit fontSize="small" />
                  </IconButton>
                </Tooltip>
              </>
            )}
            {status === 'SCHEDULED' && (
              <Tooltip title="Xóa">
                <IconButton
                  size="small"
                  color="error"
                  onClick={() => onDelete?.(session)}
                >
                  <Delete fontSize="small" />
                </IconButton>
              </Tooltip>
            )}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
}

export default SessionCard;
