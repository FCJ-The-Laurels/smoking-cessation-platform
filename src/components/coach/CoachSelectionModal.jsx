import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Grid,
  Typography,
  Box,
  CircularProgress,
  Alert,
  IconButton,
} from '@mui/material';
import { Close as CloseIcon, Info as InfoIcon } from '@mui/icons-material';
import { useAvailableCoaches } from '../../hooks/useAvailableCoaches';
import { CoachCard } from './CoachCard';
import { useSubscriptionTier } from '../../hooks/useSubscriptionTier';

/**
 * Coach Selection Modal
 * Modal to select a coach from available coaches
 * BR-013: Coach selection for VIP/trial users
 * BR-015: Show available coaches only
 *
 * @param {object} props
 * @param {boolean} props.open - Modal open state
 * @param {function} props.onClose - Close callback
 * @param {function} props.onSelect - Select coach callback
 * @param {string} props.selectedCoachId - Currently selected coach ID
 */
export const CoachSelectionModal = ({ open, onClose, onSelect, selectedCoachId }) => {
  const [selectedCoach, setSelectedCoach] = useState(null);
  const { data: coaches, isLoading, error } = useAvailableCoaches();
  console.log('[CoachSelectionModal] coaches from hook:', coaches);
  // Tạm thời mở khóa chọn coach, không chặn theo tier/thanh toán
  const canSelectCoach = true;

  const handleSelect = (coach) => {
    console.log('[CoachSelectionModal] handleSelect coach:', coach);
    setSelectedCoach(coach);
  };

  const handleConfirm = () => {
    console.log('[CoachSelectionModal] handleConfirm selectedCoach:', selectedCoach);
    console.log('[CoachSelectionModal] selectedCoach.id:', selectedCoach?.id);
    if (selectedCoach) {
      onSelect(selectedCoach);
      onClose();
    }
  };

  const handleCancel = () => {
    setSelectedCoach(null);
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={handleCancel}
      maxWidth="md"
      fullWidth
      PaperProps={{
        sx: {
          minHeight: '60vh',
          maxHeight: '90vh',
        },
      }}
    >
      <DialogTitle>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h5" component="div">
            Chọn Coach hỗ trợ
          </Typography>
          <IconButton edge="end" color="inherit" onClick={handleCancel} aria-label="close">
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent dividers>
        {/* Info Banner */}
        <Alert severity="info" icon={<InfoIcon />} sx={{ mb: 3 }}>
          <Typography variant="body2">
            Mỗi coach hỗ trợ tối đa 3 học viên để đảm bảo chất lượng. Chọn coach phù hợp với bạn để
            bắt đầu hành trình cai thuốc.
          </Typography>
        </Alert>

        {/* Loading State */}
        {isLoading && (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
            <CircularProgress />
          </Box>
        )}

        {/* Error State */}
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            Không thể tải danh sách coach. Vui lòng thử lại sau.
            {error.message && (
              <Typography variant="caption" display="block" sx={{ mt: 1 }}>
                Chi tiết: {error.message}
              </Typography>
            )}
          </Alert>
        )}

        {/* Empty State */}
        {!isLoading && !error && coaches && coaches.length === 0 && (
          <Box sx={{ textAlign: 'center', py: 4 }}>
            <Typography variant="h6" color="text.secondary" gutterBottom>
              Hiện tại không có coach khả dụng
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Tất cả coaches đã đủ số lượng học viên. Vui lòng quay lại sau.
            </Typography>
          </Box>
        )}

        {/* Coaches Grid */}
        {!isLoading && !error && coaches && coaches.length > 0 && (
          <Grid container spacing={2}>
            {coaches.map((coach) => (
              <Grid item xs={12} sm={6} key={coach.id}>
                <CoachCard
                  coach={coach}
                  selected={selectedCoach?.id === coach.id || coach.id === selectedCoachId}
                  onSelect={handleSelect}
                />
              </Grid>
            ))}
          </Grid>
        )}
      </DialogContent>

      <DialogActions sx={{ px: 3, py: 2 }}>
        <Button onClick={handleCancel} color="inherit">
          Hủy
        </Button>
        <Button
          onClick={handleConfirm}
          variant="contained"
          disabled={!selectedCoach || !canSelectCoach}
        >
          Xác nhận chọn coach
        </Button>
      </DialogActions>
    </Dialog>
  );
};
