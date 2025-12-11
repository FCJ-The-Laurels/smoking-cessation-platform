import React, { useState } from 'react';
import {
  Box,
  Typography,
  Radio,
  RadioGroup,
  FormControlLabel,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Alert,
} from '@mui/material';

/**
 * Smoke Event Form Component
 *
 * Form for reporting SMOKE events only
 * (Backend only supports SMOKE, not URGE)
 *
 * @param {Object} props
 * @param {Object} props.formData - Form data object
 * @param {Function} props.onChange - Form change handler
 * @param {number} props.currentStreak - Current streak (for warning display)
 */
export function SmokeEventForm({ formData, onChange, currentStreak }) {
  const handleChange = (field, value) => {
    onChange({
      ...formData,
      [field]: value,
    });
  };

  // Common triggers/reasons
  const reasons = [
    'STRESS',
    'SOCIAL',
    'BOREDOM',
    'AFTER_MEAL',
    'WITH_COFFEE_ALCOHOL',
    'CRAVING',
    'OTHER',
  ];

  const reasonLabels = {
    STRESS: 'Căng thẳng',
    SOCIAL: 'Giao tiếp xã hội',
    BOREDOM: 'Buồn chán',
    AFTER_MEAL: 'Sau bữa ăn',
    WITH_COFFEE_ALCOHOL: 'Uống cà phê/rượu',
    CRAVING: 'Thèm thuốc',
    OTHER: 'Khác',
  };

  return (
    <Box>
      {/* Warning */}
      {currentStreak > 0 && (
        <Alert severity="warning" sx={{ mb: 3 }}>
          Báo cáo sự kiện hút thuốc sẽ đặt lại streak của bạn từ {currentStreak}{' '}
          ngày về 0. Hãy chắc chắn về hành động này.
        </Alert>
      )}

      {/* Kind (required) */}
      <Box mb={3}>
        <Typography variant="subtitle1" className="font-semibold" mb={1}>
          Loại sự cố *
        </Typography>
        <RadioGroup
          value={formData.kind || 'SLIP'}
          onChange={(e) => handleChange('kind', e.target.value)}
        >
          <FormControlLabel
            value="SLIP"
            control={<Radio />}
            label="Trượt chân (1-2 điếu)"
          />
          <FormControlLabel
            value="RELAPSE"
            control={<Radio />}
            label="Tái phát (quay lại hút thường xuyên)"
          />
        </RadioGroup>
      </Box>

      {/* Puffs */}
      <Box mb={3}>
        <TextField
          fullWidth
          type="number"
          label="Số điếu/hơi hút"
          value={formData.puffs || ''}
          onChange={(e) => handleChange('puffs', parseInt(e.target.value) || 0)}
          InputProps={{ inputProps: { min: 0 } }}
        />
      </Box>

      {/* Reason (was trigger) */}
      <Box mb={3}>
        <FormControl fullWidth>
          <InputLabel>Nguyên nhân</InputLabel>
          <Select
            value={formData.trigger || ''}
            onChange={(e) => handleChange('trigger', e.target.value)}
            label="Nguyên nhân"
          >
            {reasons.map((reason) => (
              <MenuItem key={reason} value={reason}>
                {reasonLabels[reason]}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      {/* Notes */}
      <Box mb={3}>
        <TextField
          fullWidth
          multiline
          rows={4}
          label="Ghi chú (tùy chọn)"
          value={formData.notes || ''}
          onChange={(e) => handleChange('notes', e.target.value)}
          placeholder="Mô tả tình huống, cảm xúc của bạn..."
        />
      </Box>

      {/* Motivational message */}
      <Alert severity="info">
        Đừng nản lòng! Mỗi lần thất bại là một bài học. Hãy tiếp tục cố gắng!
      </Alert>
    </Box>
  );
}

export default SmokeEventForm;
