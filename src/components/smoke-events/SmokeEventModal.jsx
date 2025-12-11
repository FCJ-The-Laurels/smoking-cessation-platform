import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  CircularProgress,
  IconButton,
  Box,
} from '@mui/material';
import { Close } from '@mui/icons-material';
import SmokeEventForm from './SmokeEventForm';
import useReportSmokeEvent from '../../hooks/smoke-events/useReportSmokeEvent';

/**
 * Smoke Event Modal Component
 *
 * Modal for reporting smoke events
 * (Backend only supports SMOKE events, not URGE)
 *
 * @param {Object} props
 * @param {boolean} props.open - Modal open state
 * @param {Function} props.onClose - Close callback
 * @param {string} props.programId - Program ID
 * @param {number} props.currentStreak - Current streak (for warning)
 */
export function SmokeEventModal({ open, onClose, programId, currentStreak }) {
  const reportEvent = useReportSmokeEvent();
  const [formData, setFormData] = useState({
    eventType: 'SMOKE', // Backend only supports SMOKE
    kind: 'SLIP', // Required, default to SLIP
    puffs: 0,
    trigger: '',
    notes: '',
  });

  const handleSubmit = async () => {
    if (!formData.kind) {
      alert('Vui lòng chọn loại sự cố');
      return;
    }

    try {
      await reportEvent.mutateAsync({
        programId,
        eventData: {
          ...formData,
          timestamp: new Date().toISOString(),
        },
      });

      // Show success message
      alert('Đã ghi nhận. Đừng nản lòng, hãy tiếp tục cố gắng!');

      // Reset form and close
      setFormData({
        eventType: 'SMOKE',
        kind: 'SLIP',
        puffs: 0,
        trigger: '',
        notes: '',
      });
      onClose();
    } catch (error) {
      console.error('Error reporting smoke event:', error);
      alert('Có lỗi xảy ra. Vui lòng thử lại.');
    }
  };

  const handleClose = () => {
    if (reportEvent.isPending) return;

    setFormData({
      eventType: 'SMOKE',
      kind: 'SLIP',
      puffs: 0,
      trigger: '',
      notes: '',
    });
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Box display="flex" alignItems="center" justifyContent="space-between">
          <span>Báo cáo sự kiện hút thuốc</span>
          <IconButton onClick={handleClose} disabled={reportEvent.isPending}>
            <Close />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent>
        <SmokeEventForm
          formData={formData}
          onChange={setFormData}
          currentStreak={currentStreak}
        />
      </DialogContent>

      <DialogActions>
        <Button onClick={handleClose} disabled={reportEvent.isPending}>
          Hủy
        </Button>
        <Button
          variant="contained"
          onClick={handleSubmit}
          disabled={reportEvent.isPending}
          startIcon={
            reportEvent.isPending && <CircularProgress size={20} color="inherit" />
          }
        >
          {reportEvent.isPending ? 'Đang gửi...' : 'Gửi báo cáo'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default SmokeEventModal;
