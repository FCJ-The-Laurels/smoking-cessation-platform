import React from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Chip,
  Button,
  Alert,
  LinearProgress,
} from '@mui/material';
import { TrendingUp, CheckCircle, ArrowForward } from '@mui/icons-material';

/**
 * Results Step (Step 2 of Onboarding)
 *
 * Displays baseline assessment results:
 * - Addiction level with color coding
 * - Numeric score
 * - Recommendation explanation
 *
 * @param {Object} props
 * @param {Object} props.results - Results from useSubmitBaseline
 * @param {Function} props.onNext - Callback to proceed to plan preview
 */
export function ResultsStep({ results, onNext }) {
  if (!results) {
    return (
      <Alert severity="info">
        Processing your assessment...
        <LinearProgress className="mt-2" />
      </Alert>
    );
  }

  // Support both old and new backend fields
  const baselineScore = results.baselineScore ?? results.totalScore ?? 0;
  const addictionLevel = results.addictionLevel ?? results.severity ?? 'LOW'; // HIGH | MODERATE | LOW
  const recommendationReason =
    results.recommendationReason ??
    results.reason ??
    'Chúng tôi đã chọn lộ trình phù hợp nhất dựa trên kết quả của bạn.';

  // Color coding for addiction levels
  const getLevelConfig = (level) => {
    switch (level) {
      case 'HIGH':
        return {
          color: 'error',
          bgColor: 'bg-red-50',
          borderColor: 'border-red-300',
          label: 'Mức độ cao',
          description: 'Bạn cần sự hỗ trợ chuyên sâu để cai nghiện thành công',
        };
      case 'MEDIUM':
        return {
          color: 'warning',
          bgColor: 'bg-yellow-50',
          borderColor: 'border-yellow-300',
          label: 'Mức độ trung bình',
          description: 'Với kế hoạch phù hợp, bạn có thể cai nghiện thành công',
        };
      case 'LOW':
        return {
          color: 'success',
          bgColor: 'bg-green-50',
          borderColor: 'border-green-300',
          label: 'Mức độ thấp',
          description: 'Bạn có nền tảng tốt để cai nghiện thành công',
        };
      default:
        return {
          color: 'default',
          bgColor: 'bg-gray-50',
          borderColor: 'border-gray-300',
          label: level,
          description: '',
        };
    }
  };

  const levelConfig = getLevelConfig(addictionLevel);

  return (
    <Box className="max-w-2xl mx-auto">
      {/* Header */}
      <Box className="text-center mb-6">
        <CheckCircle className="text-green-500 mb-3" style={{ fontSize: 64 }} />
        <Typography variant="h4" className="font-bold mb-2">
          Kết quả đánh giá
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Chúng tôi đã phân tích mức độ nghiện của bạn
        </Typography>
      </Box>

      {/* Score Card */}
      <Card elevation={3} className="mb-4">
        <CardContent className="p-6">
          <Box className="flex items-center justify-between mb-4">
            <Typography variant="h6" className="font-semibold">
              Điểm số của bạn
            </Typography>
            <Typography variant="h3" color="primary" className="font-bold">
              {baselineScore}/50
            </Typography>
          </Box>

          <Box className="mb-4">
            <LinearProgress
              variant="determinate"
              value={(baselineScore / 50) * 100}
              className="h-3 rounded"
              color={levelConfig.color}
            />
          </Box>

          <Box className={`p-4 rounded border-2 ${levelConfig.bgColor} ${levelConfig.borderColor}`}>
            <Box className="flex items-center justify-between mb-2">
              <Typography variant="subtitle1" className="font-semibold">
                Mức độ phụ thuộc
              </Typography>
              <Chip
                label={levelConfig.label}
                color={levelConfig.color}
                icon={<TrendingUp />}
              />
            </Box>
            <Typography variant="body2" color="text.secondary">
              {levelConfig.description}
            </Typography>
          </Box>
        </CardContent>
      </Card>

      {/* Recommendation Card */}
      <Card elevation={3} className="mb-6">
        <CardContent className="p-6">
          <Typography variant="h6" className="font-semibold mb-3">
            Khuyến nghị của chúng tôi
          </Typography>
          <Typography variant="body1" className="mb-4">
            {recommendationReason}
          </Typography>
          <Alert severity="info" className="mb-0">
            Chúng tôi đã chọn lộ trình phù hợp nhất dựa trên kết quả của bạn.
            Hãy xem chi tiết lộ trình ở bước tiếp theo.
          </Alert>
        </CardContent>
      </Card>

      {/* Next Button */}
      <Box className="flex justify-center">
        <Button
          variant="contained"
          size="large"
          onClick={onNext}
          endIcon={<ArrowForward />}
          className="px-8"
        >
          Xem lộ trình được đề xuất
        </Button>
      </Box>
    </Box>
  );
}

export default ResultsStep;
