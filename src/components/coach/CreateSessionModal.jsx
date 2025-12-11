import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Box,
  Typography,
  Alert,
} from '@mui/material';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import vi from 'date-fns/locale/vi';
import { useCreateSession, useUpdateSession } from '../../hooks/coach/useSessions';
import { SESSION_TYPES } from '../../mocks/coachMockData';

/**
 * CreateSessionModal - Modal for creating/editing sessions
 *
 * @param {Object} props
 * @param {boolean} props.open - Whether modal is open
 * @param {Function} props.onClose - Callback when closed
 * @param {Array} props.users - List of users to select from
 * @param {Object} props.editingSession - Session to edit (null for create)
 */
function CreateSessionModal({ open, onClose, users = [], editingSession = null }) {
  const createSession = useCreateSession();
  const updateSession = useUpdateSession();

  const [formData, setFormData] = useState({
    userId: '',
    type: 'CHECK_IN',
    scheduledAt: new Date(),
    duration: 30,
    notes: '',
    meetingLink: '',
  });

  const [error, setError] = useState('');

  const isEditing = !!editingSession;

  // Reset form when opening modal
  useEffect(() => {
    if (open) {
      if (editingSession) {
        setFormData({
          userId: editingSession.userId,
          type: editingSession.type,
          scheduledAt: new Date(editingSession.scheduledAt),
          duration: editingSession.duration,
          notes: editingSession.notes || '',
          meetingLink: editingSession.meetingLink || '',
        });
      } else {
        setFormData({
          userId: '',
          type: 'CHECK_IN',
          scheduledAt: new Date(),
          duration: 30,
          notes: '',
          meetingLink: '',
        });
      }
      setError('');
    }
  }, [open, editingSession]);

  const handleChange = (field) => (event) => {
    setFormData(prev => ({
      ...prev,
      [field]: event.target.value,
    }));
  };

  const handleDateChange = (newDate) => {
    setFormData(prev => ({
      ...prev,
      scheduledAt: newDate,
    }));
  };

  const handleSubmit = async () => {
    // Validation
    if (!formData.userId) {
      setError('Vui lòng chọn người dùng');
      return;
    }

    if (!formData.scheduledAt) {
      setError('Vui lòng chọn thời gian');
      return;
    }

    try {
      const selectedUser = users.find(u => u.id === formData.userId);

      if (isEditing) {
        await updateSession.mutateAsync({
          sessionId: editingSession.id,
          updates: {
            ...formData,
            scheduledAt: formData.scheduledAt.toISOString(),
          },
        });
      } else {
        await createSession.mutateAsync({
          ...formData,
          scheduledAt: formData.scheduledAt.toISOString(),
          userName: selectedUser?.fullName || 'Unknown',
          userEmail: selectedUser?.email || '',
        });
      }

      onClose();
    } catch (err) {
      setError('Có lỗi xảy ra. Vui lòng thử lại.');
    }
  };

  const isSubmitting = createSession.isPending || updateSession.isPending;

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        {isEditing ? 'Chỉnh sửa lịch hẹn' : 'Tạo lịch hẹn mới'}
      </DialogTitle>

      <DialogContent>
        <Box sx={{ pt: 1, display: 'flex', flexDirection: 'column', gap: 2.5 }}>
          {error && (
            <Alert severity="error" onClose={() => setError('')}>
              {error}
            </Alert>
          )}

          {/* User selection */}
          <FormControl fullWidth required>
            <InputLabel>Người dùng</InputLabel>
            <Select
              value={formData.userId}
              label="Người dùng"
              onChange={handleChange('userId')}
              disabled={isEditing}
            >
              {users.length === 0 ? (
                <MenuItem disabled>
                  <Typography color="text.secondary">
                    Chưa có người dùng được gán
                  </Typography>
                </MenuItem>
              ) : (
                users.map((user) => (
                  <MenuItem key={user.id} value={user.id}>
                    {user.fullName} ({user.email})
                  </MenuItem>
                ))
              )}
            </Select>
          </FormControl>

          {/* Session type */}
          <FormControl fullWidth required>
            <InputLabel>Loại buổi hẹn</InputLabel>
            <Select
              value={formData.type}
              label="Loại buổi hẹn"
              onChange={handleChange('type')}
            >
              {Object.entries(SESSION_TYPES).map(([key, { label }]) => (
                <MenuItem key={key} value={key}>
                  {label}
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {/* Date/Time picker */}
          <LocalizationProvider dateAdapter={AdapterDateFns} adapterLocale={vi}>
            <DateTimePicker
              label="Thời gian *"
              value={formData.scheduledAt}
              onChange={handleDateChange}
              minDateTime={new Date()}
              slotProps={{
                textField: {
                  fullWidth: true,
                },
              }}
            />
          </LocalizationProvider>

          {/* Duration */}
          <FormControl fullWidth>
            <InputLabel>Thời lượng</InputLabel>
            <Select
              value={formData.duration}
              label="Thời lượng"
              onChange={handleChange('duration')}
            >
              <MenuItem value={15}>15 phút</MenuItem>
              <MenuItem value={30}>30 phút</MenuItem>
              <MenuItem value={45}>45 phút</MenuItem>
              <MenuItem value={60}>60 phút</MenuItem>
              <MenuItem value={90}>90 phút</MenuItem>
            </Select>
          </FormControl>

          {/* Meeting link */}
          <TextField
            label="Link cuộc họp (tùy chọn)"
            value={formData.meetingLink}
            onChange={handleChange('meetingLink')}
            placeholder="https://meet.google.com/..."
            fullWidth
          />

          {/* Notes */}
          <TextField
            label="Ghi chú"
            value={formData.notes}
            onChange={handleChange('notes')}
            multiline
            rows={3}
            placeholder="Mô tả nội dung buổi hẹn..."
            fullWidth
          />
        </Box>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose} disabled={isSubmitting}>
          Hủy
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Đang lưu...' : (isEditing ? 'Cập nhật' : 'Tạo lịch hẹn')}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default CreateSessionModal;
