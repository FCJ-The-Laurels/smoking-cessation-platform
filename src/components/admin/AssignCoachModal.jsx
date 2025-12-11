import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Typography,
  Avatar,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  ListItemSecondaryAction,
  Radio,
  Chip,
  Alert,
  CircularProgress,
  Divider,
} from '@mui/material';
import { Person, Star, Close } from '@mui/icons-material';
import { useAssignCoach, useRemoveCoach, useAvailableCoachesForAssignment } from '../../hooks/admin/useAdminActions';

/**
 * AssignCoachModal - Modal for assigning/changing coach for a user
 *
 * @param {Object} props
 * @param {boolean} props.open - Whether modal is open
 * @param {Function} props.onClose - Callback when closed
 * @param {Object} props.user - User to assign coach to
 */
function AssignCoachModal({ open, onClose, user }) {
  const [selectedCoachId, setSelectedCoachId] = useState(user?.assignedCoachId || '');
  const [error, setError] = useState('');

  const { data: coaches, isLoading: loadingCoaches } = useAvailableCoachesForAssignment();
  const assignCoach = useAssignCoach();
  const removeCoach = useRemoveCoach();

  const handleAssign = async () => {
    if (!selectedCoachId) {
      setError('Vui lòng chọn một Coach');
      return;
    }

    try {
      await assignCoach.mutateAsync({
        userId: user.id,
        coachId: selectedCoachId,
      });
      onClose();
    } catch (err) {
      setError('Không thể gán Coach. Vui lòng thử lại.');
    }
  };

  const handleRemove = async () => {
    if (!user?.assignedCoachId) return;

    if (window.confirm('Bạn có chắc muốn gỡ Coach khỏi người dùng này?')) {
      try {
        await removeCoach.mutateAsync(user.id);
        onClose();
      } catch (err) {
        setError('Không thể gỡ Coach. Vui lòng thử lại.');
      }
    }
  };

  const isSubmitting = assignCoach.isPending || removeCoach.isPending;

  // Reset selected coach when modal opens
  React.useEffect(() => {
    if (open) {
      setSelectedCoachId(user?.assignedCoachId || '');
      setError('');
    }
  }, [open, user?.assignedCoachId]);

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Box display="flex" alignItems="center" justifyContent="space-between">
          <Typography variant="h6">
            {user?.assignedCoachId ? 'Đổi Coach' : 'Gán Coach'}
          </Typography>
          <Button
            size="small"
            onClick={onClose}
            sx={{ minWidth: 'auto', p: 0.5 }}
          >
            <Close />
          </Button>
        </Box>
      </DialogTitle>

      <DialogContent dividers>
        {/* User Info */}
        <Box display="flex" alignItems="center" gap={2} mb={3} p={2} bgcolor="grey.50" borderRadius={1}>
          <Avatar sx={{ bgcolor: 'primary.main' }}>
            {user?.fullName?.charAt(0) || <Person />}
          </Avatar>
          <Box>
            <Typography fontWeight="500">{user?.fullName}</Typography>
            <Typography variant="body2" color="text.secondary">
              {user?.email}
            </Typography>
            {user?.tier && (
              <Chip label={user.tier} size="small" sx={{ mt: 0.5 }} />
            )}
          </Box>
        </Box>

        {/* Current Coach */}
        {user?.assignedCoachId && (
          <Alert
            severity="info"
            sx={{ mb: 2 }}
            action={
              <Button color="inherit" size="small" onClick={handleRemove}>
                Gỡ Coach
              </Button>
            }
          >
            Coach hiện tại: <strong>{user.assignedCoachName}</strong>
          </Alert>
        )}

        {error && (
          <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError('')}>
            {error}
          </Alert>
        )}

        <Typography variant="subtitle2" color="text.secondary" mb={2}>
          Chọn Coach để gán:
        </Typography>

        {/* Coach List */}
        {loadingCoaches ? (
          <Box display="flex" justifyContent="center" py={4}>
            <CircularProgress />
          </Box>
        ) : (
          <List disablePadding>
            {coaches?.map((coach, index) => (
              <React.Fragment key={coach.id}>
                <ListItem
                  button
                  onClick={() => setSelectedCoachId(coach.id)}
                  selected={selectedCoachId === coach.id}
                  sx={{
                    borderRadius: 1,
                    mb: 1,
                    border: selectedCoachId === coach.id ? 2 : 1,
                    borderColor: selectedCoachId === coach.id ? 'primary.main' : 'grey.200',
                  }}
                >
                  <ListItemAvatar>
                    <Avatar sx={{ bgcolor: 'primary.main' }}>
                      {coach.fullName?.charAt(0)}
                    </Avatar>
                  </ListItemAvatar>
                  <ListItemText
                    primary={
                      <Box display="flex" alignItems="center" gap={1}>
                        <Typography fontWeight="500">{coach.fullName}</Typography>
                        <Box display="flex" alignItems="center" gap={0.5}>
                          <Star sx={{ fontSize: 16, color: 'warning.main' }} />
                          <Typography variant="body2">{coach.rating}</Typography>
                        </Box>
                      </Box>
                    }
                    primaryTypographyProps={{ component: 'div' }}
                    secondary={
                      <Box>
                        <Typography variant="body2" color="text.secondary">
                          {coach.specialization}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          Đang hỗ trợ: {coach.assignedUsersCount}/{coach.maxUsers} người dùng
                        </Typography>
                      </Box>
                    }
                    secondaryTypographyProps={{ component: 'div' }}
                  />
                  <ListItemSecondaryAction>
                    <Radio
                      checked={selectedCoachId === coach.id}
                      onChange={() => setSelectedCoachId(coach.id)}
                    />
                  </ListItemSecondaryAction>
                </ListItem>
              </React.Fragment>
            ))}
          </List>
        )}

        {coaches?.length === 0 && (
          <Box textAlign="center" py={4}>
            <Typography color="text.secondary">
              Không có Coach khả dụng
            </Typography>
          </Box>
        )}
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose} disabled={isSubmitting}>
          Hủy
        </Button>
        <Button
          onClick={handleAssign}
          variant="contained"
          disabled={isSubmitting || !selectedCoachId}
        >
          {isSubmitting ? 'Đang lưu...' : 'Xác nhận'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default AssignCoachModal;
