import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Chip,
  LinearProgress,
  Skeleton,
  Alert,
  Button,
} from '@mui/material';
import { PlayArrow, Pause, CheckCircle, Timer } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useSubscriptionTier } from '../../hooks/useSubscriptionTier';

/**
 * Program Status Card Component
 *
 * Displays active program information:
 * - Program name
 * - Current day / Total days
 * - Progress bar
 * - Status (ACTIVE/PAUSED/COMPLETED)
 * - Trial info (if applicable)
 *
 * @param {Object} props
 * @param {Object} props.activeProgram - Active program data
 * @param {boolean} props.isLoading - Loading state
 */
export function ProgramStatusCard({ activeProgram, isLoading }) {
  const navigate = useNavigate();
  const { tier } = useSubscriptionTier();

  if (isLoading) {
    return (
      <Card elevation={3}>
        <CardContent>
          <Skeleton variant="text" width="70%" height={40} />
          <Skeleton variant="text" width="50%" height={30} className="mt-2" />
          <Skeleton variant="rectangular" height={10} className="mt-4" />
          <Skeleton variant="text" width="40%" height={25} className="mt-3" />
        </CardContent>
      </Card>
    );
  }

  if (!activeProgram) {
    return (
      <Card elevation={3}>
        <CardContent>
          <Alert severity="info">
            <Typography variant="body1" className="font-semibold mb-2">
              Chưa có chương trình nào
            </Typography>
            <Typography variant="body2" className="mb-3">
              Bắt đầu hành trình cai thuốc của bạn ngay hôm nay!
            </Typography>
            <Button
              variant="contained"
              color="primary"
              onClick={() => navigate('/onboarding')}
              size="small"
            >
              Bắt đầu ngay
            </Button>
          </Alert>
        </CardContent>
      </Card>
    );
  }

  const {
    templateName,
    status,
    currentDay = 0,
    planDays,
    totalDays,
    isTrial,
    trialRemainingDays,
  } = activeProgram;

  // Chỉ hiển thị "Yêu cầu thanh toán" nếu chưa có subscription trả phí
  // BASIC, PREMIUM, VIP đều là tier đã thanh toán → không hiển thị
  const paidTiers = ['BASIC', 'PREMIUM', 'VIP'];
  const hasPaidSubscription = tier && paidTiers.includes(tier.toUpperCase());
  const mustPay = !hasPaidSubscription;

  // Kiểm tra xem templateName đã chứa số ngày chưa (format: "Tên (X ngày)")
  const hasDaysInName = /\(\d+\s*ngày\)/.test(templateName || '');
  
  // Parse số ngày từ templateName nếu có (ví dụ: "THAY ĐỔI (45 ngày)")
  let parsedDays = 0;
  if (hasDaysInName) {
    const match = templateName.match(/\((\d+)\s*ngày\)/);
    if (match) {
      parsedDays = parseInt(match[1], 10);
    }
  }

  // Sử dụng totalDays nếu có, fallback về planDays, cuối cùng là parsedDays
  const totalPlanDays = totalDays || planDays || parsedDays || 0;
  
  // Tính phần trăm hoàn thành, tránh chia cho 0
  const progress = totalPlanDays > 0 ? (currentDay / totalPlanDays) * 100 : 0;
  const progressPercent = Math.round(progress) || 0;

  // Status chip config
  const getStatusConfig = (status) => {
    switch (status) {
      case 'ACTIVE':
        return { label: 'Đang hoạt động', color: 'success', icon: <PlayArrow /> };
      case 'PAUSED':
        return { label: 'Đã tạm dừng', color: 'warning', icon: <Pause /> };
      case 'COMPLETED':
        return { label: 'Hoàn thành', color: 'primary', icon: <CheckCircle /> };
      default:
        return { label: status, color: 'default', icon: null };
    }
  };

  const statusConfig = getStatusConfig(status);

  return (
    <Card elevation={3}>
      <CardContent className="p-6">
        {/* Header with Title and Status */}
        <Box className="flex items-start justify-between mb-4">
          <Typography variant="h6" className="font-bold">
            {hasDaysInName 
              ? templateName 
              : `${templateName} (${totalPlanDays} ngày)`}
          </Typography>
        </Box>
        
        {/* Status Button */}
        <Box className="mb-4">
          <Chip
            label={statusConfig.label}
            color={statusConfig.color}
            icon={statusConfig.icon}
            sx={{
              borderRadius: '20px',
              height: 32,
              fontWeight: 500,
            }}
          />
        </Box>

        {/* Trial Banner (if applicable) */}
        {isTrial && trialRemainingDays !== undefined && trialRemainingDays > 0 && (
          <Alert severity="info" className="mb-4" icon={<Timer />}>
            <Typography variant="body2" className="font-semibold">
              Dùng thử: Còn {trialRemainingDays} ngày
            </Typography>
            <Typography variant="caption">
              Nâng cấp để tiếp tục sau khi hết hạn dùng thử
            </Typography>
          </Alert>
        )}

        {isTrial && trialRemainingDays !== undefined && trialRemainingDays <= 0 && (
          <Alert severity="warning" className="mb-4">
            <Typography variant="body2" className="font-semibold">
              Hết hạn dùng thử
            </Typography>
            <Button
              size="small"
              variant="outlined"
              color="warning"
              onClick={() => navigate('/program/settings')}
              className="mt-2"
            >
              Nâng cấp ngay
            </Button>
          </Alert>
        )}

        {/* Nếu trial đã tắt (false/null) thì bắt buộc thanh toán/nâng cấp */}
        {mustPay && (
          <Alert severity="warning" className="mb-4">
            <Typography variant="body2" className="font-semibold">
              Yêu cầu thanh toán để tiếp tục hành trình
            </Typography>
            <Button
              size="small"
              variant="contained"
              color="warning"
              onClick={() => navigate('/program/settings')}
              className="mt-2"
            >
              Thanh toán / Nâng cấp
            </Button>
          </Alert>
        )}

        {/* Progress */}
        <Box className="mb-4">
          <Typography variant="body2" color="text.secondary" className="mb-2">
            Tiến độ
          </Typography>
          <Box className="flex items-center gap-2 mb-1">
            <Box className="flex-1">
              <LinearProgress
                variant="determinate"
                value={progress}
                className="h-3 rounded"
                color={status === 'COMPLETED' ? 'success' : 'primary'}
              />
            </Box>
            <Typography variant="body2" className="font-semibold" color="primary">
              Ngày {currentDay || 0} / {totalPlanDays}
            </Typography>
          </Box>
          <Typography variant="caption" color="text.secondary">
            {progressPercent}% hoàn thành
          </Typography>
        </Box>

        {/* Action Buttons */}
        <Box className="flex flex-col gap-2">
          {status === 'ACTIVE' && (
            <Button
              variant="outlined"
              color="primary"
              size="small"
              onClick={() => navigate('/tasks')}
              fullWidth
              sx={{
                borderRadius: 2,
                textTransform: 'none',
              }}
            >
              Xem nhiệm vụ hôm nay
            </Button>
          )}
          <Typography
            variant="body2"
            component="a"
            onClick={() => navigate('/program/settings')}
            sx={{
              cursor: 'pointer',
              color: 'primary.main',
              textDecoration: 'none',
              '&:hover': {
                textDecoration: 'underline',
              },
              textAlign: 'center',
            }}
          >
            Cài đặt
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
}

export default ProgramStatusCard;
