import React, { useEffect, useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Typography,
  RadioGroup,
  FormControlLabel,
  Radio,
  Card,
  CardContent,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  IconButton,
  Chip,
  CircularProgress,
} from '@mui/material';
import {
  Close as CloseIcon,
  CheckCircle as CheckIcon,
  Upgrade as UpgradeIcon,
} from '@mui/icons-material';
import { useUpgradeProgram } from '../../hooks/useUpgradeProgram';
import { useSubscriptionTier } from '../../hooks/useSubscriptionTier';
import {
  SUBSCRIPTION_TIERS,
  SUBSCRIPTION_PRICING,
  formatPrice,
} from '../../constants/subscriptionTiers';

/**
 * Upgrade Modal Component
 * Modal for upgrading subscription with MoMo payment
 * BR-111: Upgrade from trial
 * BR-112: Upgrade to Premium
 *
 * @param {object} props
 * @param {boolean} props.open - Modal open state
 * @param {function} props.onClose - Close callback
 */
export const UpgradeModal = ({ open, onClose }) => {
  const {
    tier,
    isTrial,
    isTrialExpired,
    programId,
    getRecommendedUpgrade,
    isLoading: tierLoading,
  } = useSubscriptionTier();

  const recommendedTier = getRecommendedUpgrade();
  const [selectedTier, setSelectedTier] = useState(recommendedTier);

  const { mutate: upgradeProgram, isLoading } = useUpgradeProgram();

  // Get available upgrade options
  // Chỉ cho phép nâng cấp lên VIP
  const getUpgradeOptions = () => [SUBSCRIPTION_TIERS.VIP];

  const upgradeOptions = getUpgradeOptions();

  // Đặt mặc định lựa chọn nếu chưa có
  useEffect(() => {
    if (!selectedTier && upgradeOptions.length > 0) {
      setSelectedTier(upgradeOptions[0]);
    }
  }, [upgradeOptions, selectedTier]);

  const handleUpgrade = () => {
    if (!selectedTier || !programId) return;

    const pricing = SUBSCRIPTION_PRICING[selectedTier];

    upgradeProgram({
      programId,
      targetTier: selectedTier,
      amount: pricing.price,
    });

    // Note: Modal will stay open until redirect to MoMo
    // User will be redirected to MoMo payment page
  };

  const renderPricingCard = (tierKey) => {
    const pricing = SUBSCRIPTION_PRICING[tierKey];
    if (!pricing) return null; // safety guard
    const isRecommended = tierKey === recommendedTier;
    const isSelected = tierKey === selectedTier;

    return (
      <Card
        key={tierKey}
        sx={{
          mb: 2,
          border: 2,
          borderColor: isSelected ? 'primary.main' : 'divider',
          position: 'relative',
          transition: 'all 0.3s ease',
          '&:hover': {
            boxShadow: 4,
          },
        }}
      >
        {isRecommended && (
          <Chip
            label="Được đề xuất"
            color="primary"
            size="small"
            sx={{
              position: 'absolute',
              top: -12,
              right: 16,
            }}
          />
        )}

        <CardContent>
          <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 2 }}>
            <Radio
              checked={isSelected}
              onChange={() => setSelectedTier(tierKey)}
              value={tierKey}
              sx={{ mt: -1 }}
            />
            <Box sx={{ flexGrow: 1 }}>
              <Typography variant="h6" gutterBottom>
                {tierKey === SUBSCRIPTION_TIERS.BASIC 
                  ? `${pricing.name} (mở chat coach)`
                  : tierKey === SUBSCRIPTION_TIERS.PREMIUM
                  ? `${pricing.name} (chat coach ưu tiên + cộng đồng)`
                  : pricing.name}
              </Typography>
              <Typography variant="h4" color="primary" gutterBottom>
                {formatPrice(pricing.price)}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {pricing.duration} ngày
              </Typography>
            </Box>
          </Box>

          <List dense>
            {pricing.features.map((feature, index) => (
              <ListItem key={index} sx={{ px: 0 }}>
                <ListItemIcon sx={{ minWidth: 32 }}>
                  <CheckIcon color="success" fontSize="small" />
                </ListItemIcon>
                <ListItemText
                  primary={feature}
                  primaryTypographyProps={{ variant: 'body2' }}
                />
              </ListItem>
            ))}
          </List>
        </CardContent>
      </Card>
    );
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h5" component="div">
            Nâng cấp gói đăng ký
          </Typography>
          <IconButton edge="end" color="inherit" onClick={onClose} aria-label="close">
            <CloseIcon />
          </IconButton>
        </Box>
      </DialogTitle>

      <DialogContent dividers>
        {/* Current Status */}
        <Box sx={{ mb: 3, p: 2, bgcolor: 'info.lighter', borderRadius: 1 }}>
          <Typography variant="subtitle2" gutterBottom>
            Gói hiện tại
          </Typography>
          <Typography variant="body2">
            {isTrial ? (
              <>
                Trial (3 dịch vụ): Dùng thử (
                {isTrialExpired ? 'Đã hết hạn' : 'Còn hiệu lực'}
                )
              </>
            ) : (
              SUBSCRIPTION_PRICING[tier]?.name || 'Unknown'
            )}
          </Typography>
        </Box>

        {/* Loading state */}
        {tierLoading && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, py: 3 }}>
            <CircularProgress size={20} />
            <Typography variant="body2" color="text.secondary">
              Đang tải thông tin gói...
            </Typography>
          </Box>
        )}

        {/* No upgrade options */}
        {!tierLoading && upgradeOptions.length === 0 && (
          <Box sx={{ textAlign: 'center', py: 4 }}>
            <Typography variant="h6" color="text.secondary" gutterBottom>
              Bạn đang sử dụng gói cao nhất
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Không có gói nâng cấp khả dụng.
            </Typography>
          </Box>
        )}

        {/* Upgrade Options */}
        {!tierLoading && upgradeOptions.length > 0 && (
          <RadioGroup value={selectedTier} onChange={(e) => setSelectedTier(e.target.value)}>
            {upgradeOptions.map(renderPricingCard)}
          </RadioGroup>
        )}

        {/* Payment Info */}
        {selectedTier && (
          <Box sx={{ mt: 2, p: 2, bgcolor: 'warning.lighter', borderRadius: 1 }}>
            <Typography variant="caption" color="text.secondary" component="div">
              <Box component="p" sx={{ mb: 1 }}>
                Bạn sẽ được chuyển đến trang thanh toán MoMo để hoàn tất giao dịch.
                Sau khi thanh toán thành công, chương trình của bạn sẽ tự động được nâng cấp.
              </Box>
              <Box component="p" sx={{ mt: 1, fontWeight: 500 }}>
                Lưu ý: Tier mở khóa tính năng (chat coach, cộng đồng, ...); Trial chỉ dùng thử 3 dịch vụ.
              </Box>
            </Typography>
          </Box>
        )}
      </DialogContent>

      <DialogActions sx={{ px: 3, py: 2 }}>
        <Button onClick={onClose} color="inherit" disabled={isLoading}>
          Hủy
        </Button>
        <Button
          onClick={handleUpgrade}
          variant="contained"
          disabled={!selectedTier || isLoading}
          startIcon={isLoading ? <CircularProgress size={20} /> : <UpgradeIcon />}
        >
          {isLoading ? 'Đang xử lý...' : 'Thanh toán ngay'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};
