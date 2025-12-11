import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Chip,
  Button,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Skeleton,
  Alert,
  Grid,
  CardActionArea,
} from '@mui/material';
import {
  CheckCircle,
  Schedule,
  TrendingUp,
  ArrowForward,
  LocalFireDepartment,
  Star,
} from '@mui/icons-material';

/**
 * Plan Preview Step (Step 3 of Onboarding)
 *
 * Displays all 3 plan templates as selectable cards:
 * - Highlights the recommended plan
 * - Shows plan name, duration, features
 * - Allows user to select any plan
 * - Proceeds to enrollment with selected plan
 *
 * @param {Object} props
 * @param {Array} props.templates - Array of all plan templates
 * @param {string} props.recommendedTemplateId - ID of recommended plan
 * @param {boolean} props.isLoading - Loading state
 * @param {Function} props.onSelectPlan - Callback when user selects a plan
 */
export function PlanPreviewStep({ templates, recommendedTemplateId, totalScore, severity, isLoading, onSelectPlan }) {
  const [selectedId, setSelectedId] = useState(recommendedTemplateId);

  // Map severity to Vietnamese labels
  const severityLabels = {
    LOW: { text: 'Nhẹ', color: 'success' },
    MEDIUM: { text: 'Trung bình', color: 'warning' },
    HIGH: { text: 'Cao', color: 'error' },
  };
  const handleSelect = (templateId) => {
    setSelectedId(templateId);
  };

  const handleContinue = () => {
    if (selectedId) {
      onSelectPlan(selectedId);
    }
  };

  if (isLoading) {
    return (
      <Box className="max-w-4xl mx-auto">
        <Grid container spacing={3}>
          {[1, 2, 3].map((i) => (
            <Grid item xs={12} md={4} key={i}>
              <Skeleton variant="rectangular" height={400} className="rounded" />
            </Grid>
          ))}
        </Grid>
      </Box>
    );
  }

  if (!templates || templates.length === 0) {
    return (
      <Alert severity="error">
        Không thể tải thông tin lộ trình. Vui lòng thử lại.
      </Alert>
    );
  }

  return (
    <Box className="max-w-6xl mx-auto">
      {/* Header */}
      <Box className="text-center mb-6">
        <LocalFireDepartment className="text-orange-500 mb-3" style={{ fontSize: 64 }} />
        <Typography variant="h4" className="font-bold mb-2">
          Chọn lộ trình phù hợp với bạn
        </Typography>
        <Typography variant="body1" color="text.secondary" className="mb-2">
          Chúng tôi khuyên dùng lộ trình được đánh dấu, nhưng bạn có thể chọn lộ trình khác
        </Typography>
      </Box>

      {/* Assessment Results Summary */}
      {totalScore !== undefined && severity && (
        <Alert severity="info" className="mb-6 max-w-2xl mx-auto">
          <Box display="flex" justifyContent="center" alignItems="center" gap={3} flexWrap="wrap">
            <Box display="flex" alignItems="center" gap={1}>
              <Typography variant="body2" fontWeight="600">
                Điểm đánh giá:
              </Typography>
              <Chip
                label={`${totalScore} / 50`}
                color="primary"
                size="small"
                sx={{ fontWeight: 'bold' }}
              />
            </Box>
            <Box display="flex" alignItems="center" gap={1}>
              <Typography variant="body2" fontWeight="600">
                Mức độ phụ thuộc:
              </Typography>
              <Chip
                label={severityLabels[severity]?.text || severity}
                color={severityLabels[severity]?.color || 'default'}
                size="small"
                sx={{ fontWeight: 'bold' }}
              />
            </Box>
          </Box>
        </Alert>
      )}

      {/* Plan Cards Grid */}
      <Grid container spacing={3} className="mb-6">
        {templates.map((template) => {
          const isRecommended = template.id === recommendedTemplateId;
          const isSelected = template.id === selectedId;

          return (
            <Grid item xs={12} md={4} key={template.id}>
              <Card
                elevation={isSelected ? 8 : 3}
                sx={{
                  height: '100%',
                  border: isSelected ? '3px solid' : '1px solid',
                  borderColor: isSelected ? 'primary.main' : 'grey.300',
                  position: 'relative',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: 6,
                  },
                }}
              >
                {/* Recommended Badge */}
                {isRecommended && (
                  <Box
                    sx={{
                      position: 'absolute',
                      top: -12,
                      right: 16,
                      backgroundColor: 'success.main',
                      color: 'white',
                      px: 2,
                      py: 0.5,
                      borderRadius: 2,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 0.5,
                      fontWeight: 'bold',
                      fontSize: '0.875rem',
                      zIndex: 1,
                      boxShadow: 2,
                    }}
                  >
                    <Star fontSize="small" />
                    Phù hợp nhất
                  </Box>
                )}

                <CardActionArea onClick={() => handleSelect(template.id)}>
                  <CardContent sx={{ p: 4, pt: isRecommended ? 5 : 4 }}>
                    {/* Plan Name */}
                    <Typography variant="h6" className="font-bold mb-2">
                      {template.name}
                    </Typography>

                    {/* Duration */}
                    <Box className="mb-3">
                      <Chip
                        icon={<Schedule />}
                        label={`${template.durationDays} ngày`}
                        color={isSelected ? 'primary' : 'default'}
                        size="small"
                      />
                    </Box>

                    {/* Description */}
                    <Typography variant="body2" className="mb-3" color="text.secondary">
                      {template.description}
                    </Typography>

                    {/* Features List */}
                    {template.features && template.features.length > 0 && (
                      <List dense className="p-0">
                        {template.features.slice(0, 3).map((feature, index) => (
                          <ListItem key={index} className="px-0 py-1">
                            <ListItemIcon sx={{ minWidth: 32 }}>
                              <CheckCircle className="text-green-500" fontSize="small" />
                            </ListItemIcon>
                            <ListItemText
                              primary={feature}
                              primaryTypographyProps={{
                                variant: 'body2',
                                fontSize: '0.875rem',
                              }}
                            />
                          </ListItem>
                        ))}
                        {template.features.length > 3 && (
                          <ListItem className="px-0 py-1">
                            <ListItemText
                              primary={`+${template.features.length - 3} tính năng khác`}
                              primaryTypographyProps={{
                                variant: 'body2',
                                fontSize: '0.875rem',
                                color: 'text.secondary',
                                fontStyle: 'italic',
                              }}
                            />
                          </ListItem>
                        )}
                      </List>
                    )}

                    {/* Success Rate */}
                    {template.successRate && (
                      <Box className="mt-3 p-2 bg-green-50 rounded">
                        <Box className="flex items-center gap-1">
                          <TrendingUp fontSize="small" className="text-green-600" />
                          <Typography variant="body2" className="font-semibold">
                            Tỷ lệ thành công: {template.successRate}%
                          </Typography>
                        </Box>
                      </Box>
                    )}
                  </CardContent>
                </CardActionArea>
              </Card>
            </Grid>
          );
        })}
      </Grid>

      {/* Info Alert */}
      <Alert severity="success" className="mb-6">
        <Typography variant="body2" className="font-semibold mb-1">
          Bắt đầu dùng thử miễn phí 7 ngày
        </Typography>
        <Typography variant="body2">
          Bạn có thể trải nghiệm đầy đủ tính năng mà không cần thanh toán.
          Hủy bất cứ lúc nào trong thời gian dùng thử.
        </Typography>
      </Alert>

      {/* Continue Button */}
      <Box className="flex justify-center">
        <Button
          variant="contained"
          size="large"
          color="primary"
          onClick={handleContinue}
          disabled={!selectedId}
          endIcon={<ArrowForward />}
          className="px-8"
        >
          Tiếp tục với lộ trình này
        </Button>
      </Box>
    </Box>
  );
}

export default PlanPreviewStep;
