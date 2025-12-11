import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  Card,
  CardContent,
  Button,
  Alert,
  Chip,
} from '@mui/material';
import { Settings, Pause, PlayArrow, Stop, Upgrade } from '@mui/icons-material';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import ConfirmationDialog from '../components/modals/ConfirmationDialog';
import { UpgradeModal } from '../components/payment/UpgradeModal';
import useDashboardData from '../hooks/dashboard/useDashboardData';
import usePauseProgram from '../hooks/program/usePauseProgram';
import useResumeProgram from '../hooks/program/useResumeProgram';
import useEndProgram from '../hooks/program/useEndProgram';

/**
 * Program Settings Page
 *
 * Manage program status: pause, resume, end, upgrade
 *
 * Route: /program/settings
 * Protected: Yes (customer role)
 */
function ProgramSettingsPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { data: dashboardData, isLoading } = useDashboardData();
  const activeProgram = dashboardData?.activeProgram;

  const pauseProgram = usePauseProgram();
  const resumeProgram = useResumeProgram();
  const endProgram = useEndProgram();

  const [confirmDialog, setConfirmDialog] = useState({
    open: false,
    action: null,
    message: '',
  });

  const [upgradeModalOpen, setUpgradeModalOpen] = useState(false);

  // Auto-open upgrade modal if tab=subscription in URL
  useEffect(() => {
    if (searchParams.get('tab') === 'subscription') {
      setUpgradeModalOpen(true);
      // Clear the query param after opening
      setSearchParams({});
    }
  }, [searchParams, setSearchParams]);

  const handlePause = () => {
    setConfirmDialog({
      open: true,
      action: 'pause',
      message: 'Tạm dừng chương trình sẽ ảnh hưởng đến huy hiệu "Perseverance". Bạn có chắc chắn?',
    });
  };

  const handleOpenUpgrade = () => {
    setUpgradeModalOpen(true);
  };

  const handleCloseUpgrade = () => {
    setUpgradeModalOpen(false);
  };

  const handleResume = async () => {
    await resumeProgram.mutateAsync(activeProgram.id);
    alert('Đã tiếp tục chương trình');
  };

  const handleEnd = () => {
    setConfirmDialog({
      open: true,
      action: 'end',
      message: 'Kết thúc chương trình sớm không thể hoàn tác. Bạn có chắc chắn?',
    });
  };

  const handleConfirm = async () => {
    if (!activeProgram) return;

    if (confirmDialog.action === 'pause') {
      await pauseProgram.mutateAsync(activeProgram.id);
      alert('Đã tạm dừng chương trình');
    } else if (confirmDialog.action === 'end') {
      await endProgram.mutateAsync(activeProgram.id);
      alert('Đã kết thúc chương trình');
      navigate('/dashboard');
    }
  };

  if (isLoading) {
    return (
      <Layout>
        <Box className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
          <Container maxWidth="md" className="py-8">
            <Typography>Đang tải...</Typography>
          </Container>
        </Box>
      </Layout>
    );
  }

  if (!activeProgram) {
    return (
      <Layout>
        <Box className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
          <Container maxWidth="md" className="py-8">
            <Alert severity="warning">
              Bạn chưa có chương trình nào đang hoạt động.
            </Alert>
            <Button variant="contained" onClick={() => navigate('/onboarding')} sx={{ mt: 2 }}>
              Bắt đầu chương trình
            </Button>
          </Container>
        </Box>
      </Layout>
    );
  }

  const isPaused = activeProgram.status === 'PAUSED';
  const trialFlag = activeProgram.trial; // boolean or null
  const isTrial = trialFlag === true || activeProgram.subscriptionType === 'TRIAL';
  const needsPayment = !isTrial; // trial false/null/undefined → yêu cầu thanh toán/nâng cấp

  return (
    <Layout>
      <Box className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
        <Container maxWidth="md" className="py-8">
          {/* Header */}
          <Box display="flex" alignItems="center" gap={2} mb={4}>
            <Settings className="text-gray-600" style={{ fontSize: 48 }} />
            <Box>
              <Typography variant="h4" className="font-bold">
                Quản lý chương trình
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {activeProgram.planTemplateName}
              </Typography>
            </Box>
          </Box>

          {/* Trial Banner */}
          {isTrial && activeProgram.trialRemainingDays >= 0 && (
            <Alert severity="info" sx={{ mb: 3 }}>
              ⏰ Bạn còn {activeProgram.trialRemainingDays} ngày dùng thử miễn phí.{' '}
              <Button size="small" variant="contained" color="warning" sx={{ ml: 2 }}>
                Nâng cấp ngay
              </Button>
            </Alert>
          )}

          {/* Program Info */}
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Typography variant="h6" className="font-semibold" mb={2}>
                Thông tin chương trình
              </Typography>

              <Box display="flex" justifyContent="space-between" mb={1}>
                <Typography color="text.secondary">Trạng thái:</Typography>
                <Chip
                  label={isPaused ? 'Đã tạm dừng' : 'Đang hoạt động'}
                  color={isPaused ? 'warning' : 'success'}
                  size="small"
                />
              </Box>

              <Box display="flex" justifyContent="space-between" mb={1}>
                <Typography color="text.secondary">Loại đăng ký:</Typography>
              <Chip
                label={needsPayment ? 'Chưa thanh toán' : 'Dùng thử'}
                color={needsPayment ? 'warning' : 'info'}
                size="small"
              />
              </Box>

              <Box display="flex" justifyContent="space-between" mb={1}>
                <Typography color="text.secondary">Ngày hiện tại:</Typography>
                <Typography>Ngày {activeProgram.currentDay || 1}</Typography>
              </Box>

              {activeProgram.startDate && (
                <Box display="flex" justifyContent="space-between">
                  <Typography color="text.secondary">Ngày bắt đầu:</Typography>
                  <Typography>
                    {new Date(activeProgram.startDate).toLocaleDateString('vi-VN')}
                  </Typography>
                </Box>
              )}
            </CardContent>
          </Card>

          {/* Program Actions */}
          <Card>
            <CardContent>
              <Typography variant="h6" className="font-semibold" mb={2}>
                Hành động
              </Typography>

              <Box display="flex" flexDirection="column" gap={2}>
                {!isPaused ? (
                  <Button
                    variant="outlined"
                    color="warning"
                    startIcon={<Pause />}
                    onClick={handlePause}
                    fullWidth
                  >
                    Tạm dừng chương trình
                  </Button>
                ) : (
                  <Button
                    variant="contained"
                    color="success"
                    startIcon={<PlayArrow />}
                    onClick={handleResume}
                    fullWidth
                  >
                    Tiếp tục chương trình
                  </Button>
                )}

                <Button
                  variant="outlined"
                  color="error"
                  startIcon={<Stop />}
                  onClick={handleEnd}
                  fullWidth
                >
                  Kết thúc chương trình
                </Button>

                {(isTrial || needsPayment) && (
                  <Button
                    variant="contained"
                    color="warning"
                    startIcon={<Upgrade />}
                    onClick={handleOpenUpgrade}
                    fullWidth
                  >
                    Nâng cấp / Thanh toán
                  </Button>
                )}
              </Box>
            </CardContent>
          </Card>

          {/* Confirmation Dialog */}
          <ConfirmationDialog
            open={confirmDialog.open}
            onClose={() => setConfirmDialog({ ...confirmDialog, open: false })}
            onConfirm={handleConfirm}
            title="Xác nhận"
            message={confirmDialog.message}
          />

          {/* Upgrade Modal */}
          <UpgradeModal
            open={upgradeModalOpen}
            onClose={handleCloseUpgrade}
          />
        </Container>
      </Box>
    </Layout>
  );
}

export default ProgramSettingsPage;
