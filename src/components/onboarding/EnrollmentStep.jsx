import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  FormControlLabel,
  Switch,
  Checkbox,
  CircularProgress,
  Alert,
  Chip,
} from '@mui/material';
import {
  RocketLaunch,
  EmojiEvents,
  PersonAdd as PersonAddIcon,
  CheckCircle as CheckCircleIcon,
} from '@mui/icons-material';
import { CoachSelectionModal } from '../coach/CoachSelectionModal';

/**
 * Enrollment Step (Step 4 of Onboarding - Final Step)
 *
 * Allows user to:
 * - Choose between trial (7 days free) or paid
 * - Accept terms and conditions
 * - Create program and start journey
 *
 * @param {Object} props
 * @param {string} props.selectedPlanId - Selected plan template ID to enroll in
 * @param {Function} props.onEnroll - Callback when enrollment is successful
 * @param {boolean} props.isEnrolling - Loading state during enrollment
 * @param {Error} props.error - Error object if enrollment fails
 */
export function EnrollmentStep({ selectedPlanId, onEnroll, isEnrolling, error }) {
  const [isTrial, setIsTrial] = useState(true);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [selectedCoach, setSelectedCoach] = useState(null);
  const [coachModalOpen, setCoachModalOpen] = useState(false);

  const handleEnroll = () => {
    if (!acceptedTerms) {
      return;
    }

    onEnroll({
      planTemplateId: selectedPlanId,
      trial: isTrial,
      coachId: selectedCoach?.id || null,
    });
  };

  const handleSelectCoach = (coach) => {
    setSelectedCoach(coach);
  };

  const openCoachModal = () => {
    setCoachModalOpen(true);
  };

  const closeCoachModal = () => {
    setCoachModalOpen(false);
  };

  return (
    <Box className="max-w-2xl mx-auto">
      {/* Header */}
      <Box className="text-center mb-6">
        <RocketLaunch className="text-blue-500 mb-3" style={{ fontSize: 64 }} />
        <Typography variant="h4" className="font-bold mb-2">
          Sẵn sàng bắt đầu?
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Chỉ còn một bước nữa thôi!
        </Typography>
      </Box>

      {/* Error Alert */}
      {error && (
        <Alert severity="error" className="mb-4">
          <Typography variant="body2">
            {error.status === 409
              ? 'Bạn đã có một chương trình đang hoạt động. Vui lòng hoàn thành hoặc kết thúc chương trình hiện tại trước khi đăng ký mới.'
              : error.message || 'Có lỗi xảy ra. Vui lòng thử lại.'}
          </Typography>
        </Alert>
      )}

      {/* Trial Selection Card */}
      <Card elevation={3} className="mb-4">
        <CardContent className="p-6">
          <Typography variant="h6" className="font-semibold mb-4">
            Chọn gói của bạn
          </Typography>

          {/* Trial Toggle */}
          <Box className={`p-4 rounded border-2 transition-all ${
            isTrial
              ? 'border-green-500 bg-green-50'
              : 'border-gray-300 bg-gray-50'
          }`}>
            <FormControlLabel
              control={
                <Switch
                  checked={isTrial}
                  onChange={(e) => setIsTrial(e.target.checked)}
                  color="success"
                />
              }
              label={
                <Box>
                  <Typography variant="subtitle1" className="font-semibold">
                    {isTrial ? 'Dùng thử miễn phí 7 ngày' : 'Trả phí ngay'}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {isTrial
                      ? 'Trải nghiệm đầy đủ tính năng. Hủy bất cứ lúc nào.'
                      : 'Bỏ qua dùng thử và bắt đầu ngay với gói Premium.'}
                  </Typography>
                </Box>
              }
            />
          </Box>

          {/* Pricing Info */}
          <Box className="mt-4 p-4 bg-blue-50 rounded">
            <Typography variant="body2" className="font-semibold mb-2">
              {isTrial ? 'Sau 7 ngày dùng thử:' : 'Thanh toán:'}
            </Typography>
            <Typography variant="h5" color="primary" className="font-bold">
              199,000đ / tháng
            </Typography>
            <Typography variant="body2" color="text.secondary" className="mt-1">
              Hủy bất cứ lúc nào. Không cam kết dài hạn.
            </Typography>
          </Box>
        </CardContent>
      </Card>

      {/* Coach Selection Card */}
      <Card elevation={3} className="mb-4">
        <CardContent className="p-6">
          <Typography variant="h6" className="font-semibold mb-3">
            Chọn Coach hỗ trợ (Tùy chọn)
          </Typography>
          <Typography variant="body2" color="text.secondary" className="mb-4">
            Coach sẽ đồng hành và hỗ trợ bạn trong suốt hành trình cai thuốc.
            Bạn có thể chọn coach ngay bây giờ hoặc sau này.
          </Typography>

          {selectedCoach ? (
            <Box className="p-4 rounded border-2 border-green-500 bg-green-50">
              <Box className="flex items-center justify-between">
                <Box className="flex items-center gap-2">
                  <CheckCircleIcon className="text-green-600" />
                  <Box>
                    <Typography variant="subtitle1" className="font-semibold">
                      {selectedCoach.name}
                    </Typography>
                    {selectedCoach.specialization && (
                      <Typography variant="body2" color="text.secondary">
                        {selectedCoach.specialization}
                      </Typography>
                    )}
                  </Box>
                </Box>
                <Button
                  variant="outlined"
                  size="small"
                  onClick={openCoachModal}
                >
                  Thay đổi
                </Button>
              </Box>
            </Box>
          ) : (
            <Button
              variant="outlined"
              fullWidth
              startIcon={<PersonAddIcon />}
              onClick={openCoachModal}
              size="large"
            >
              Chọn Coach
            </Button>
          )}
        </CardContent>
      </Card>

      {/* Badge Reward Info */}
      <Card elevation={3} className="mb-4 bg-gradient-to-r from-orange-50 to-yellow-50">
        <CardContent className="p-6">
          <Box className="flex items-start gap-4">
            <EmojiEvents className="text-yellow-600" style={{ fontSize: 48 }} />
            <Box>
              <Typography variant="h6" className="font-semibold mb-2">
                Nhận ngay huy hiệu đầu tiên!
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Khi bắt đầu hành trình, bạn sẽ nhận được huy hiệu <strong>"Khởi Hành"</strong> -
                dấu hiệu đầu tiên của quyết tâm thay đổi!
              </Typography>
            </Box>
          </Box>
        </CardContent>
      </Card>

      {/* Terms and Conditions */}
      <Box className="mb-6">
        <FormControlLabel
          control={
            <Checkbox
              checked={acceptedTerms}
              onChange={(e) => setAcceptedTerms(e.target.checked)}
              color="primary"
            />
          }
          label={
            <Typography variant="body2">
              Tôi đã đọc và đồng ý với{' '}
              <a href="/terms" target="_blank" className="text-blue-600 underline">
                Điều khoản sử dụng
              </a>{' '}
              và{' '}
              <a href="/privacy" target="_blank" className="text-blue-600 underline">
                Chính sách bảo mật
              </a>
            </Typography>
          }
        />
      </Box>

      {/* Enroll Button */}
      <Box className="flex justify-center">
        <Button
          variant="contained"
          size="large"
          color="primary"
          onClick={handleEnroll}
          disabled={!acceptedTerms || isEnrolling}
          startIcon={isEnrolling ? <CircularProgress size={20} /> : <RocketLaunch />}
          className="px-12 py-3"
          sx={{ fontSize: '1.1rem' }}
        >
          {isEnrolling ? 'Đang tạo chương trình...' : 'Bắt đầu hành trình ngay'}
        </Button>
      </Box>

      {/* Additional Info */}
      <Typography variant="body2" color="text.secondary" className="text-center mt-4">
        Bằng cách bắt đầu, bạn đang thực hiện bước đầu tiên quan trọng nhất.
        Chúng tôi sẽ luôn đồng hành cùng bạn!
      </Typography>

      {/* Coach Selection Modal */}
      <CoachSelectionModal
        open={coachModalOpen}
        onClose={closeCoachModal}
        onSelect={handleSelectCoach}
        selectedCoachId={selectedCoach?.id}
      />
    </Box>
  );
}

export default EnrollmentStep;
