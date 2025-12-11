import React from 'react';
import { Alert, Button, Box, Typography, Paper } from '@mui/material';
import { Lock as LockIcon, Upgrade as UpgradeIcon } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useSubscriptionTier } from '../../hooks/useSubscriptionTier';
import { getSubscriptionTierName, SUBSCRIPTION_TIERS } from '../../constants/subscriptionTiers';

/**
 * Protected Feature Component
 * Wraps features that require subscription access
 * Shows upgrade prompt if user doesn't have access
 *
 * @param {object} props
 * @param {string} props.feature - Feature key from FEATURE_ACCESS
 * @param {React.ReactNode} props.children - Content to show if user has access
 * @param {string} props.fallbackMessage - Custom message when access denied
 * @param {boolean} props.showUpgradeButton - Show upgrade button (default: true)
 * @param {string} props.variant - Display variant: 'alert' | 'card' (default: 'alert')
 */
export const ProtectedFeature = ({
  feature,
  children,
  fallbackMessage,
  showUpgradeButton = true,
  variant = 'alert',
}) => {
  const navigate = useNavigate();
  const {
    canAccessFeature,
    getRecommendedUpgrade,
    isTrialExpired,
    isTrial,
    trialRemainingDays,
    tier,
  } = useSubscriptionTier();

  // Check access
  const hasAccess = canAccessFeature(feature);

  if (hasAccess) {
    return <>{children}</>;
  }

  // Determine upgrade message
  const recommendedTier = getRecommendedUpgrade();
  const recommendedTierName = getSubscriptionTierName(recommendedTier);

  let message = fallbackMessage;
  if (!message) {
    if (isTrialExpired) {
      message = `Thời gian dùng thử đã hết. Nâng cấp lên ${recommendedTierName} để tiếp tục sử dụng tính năng này.`;
    } else if (isTrial) {
      message = `Bạn đang dùng thử (còn ${trialRemainingDays} ngày). Nâng cấp lên ${recommendedTierName} để sử dụng tính năng này sau khi hết hạn.`;
    } else {
      message = `Tính năng này yêu cầu gói ${recommendedTierName}. Nâng cấp ngay để sử dụng.`;
    }
  }

  const handleUpgrade = () => {
    navigate('/program/settings?tab=subscription');
  };

  // Alert variant (inline)
  if (variant === 'alert') {
    return (
      <Alert
        severity="warning"
        icon={<LockIcon />}
        action={
          showUpgradeButton && (
            <Button color="inherit" size="small" onClick={handleUpgrade} startIcon={<UpgradeIcon />}>
              Nâng cấp
            </Button>
          )
        }
      >
        {message}
      </Alert>
    );
  }

  // Card variant (full block)
  return (
    <Paper
      elevation={0}
      sx={{
        p: 4,
        textAlign: 'center',
        backgroundColor: 'action.hover',
        border: '2px dashed',
        borderColor: 'divider',
      }}
    >
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
        <LockIcon sx={{ fontSize: 48, color: 'text.secondary' }} />
        <Typography variant="h6" color="text.secondary">
          Tính năng Premium
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 500 }}>
          {message}
        </Typography>
        {showUpgradeButton && (
          <Button
            variant="contained"
            color="primary"
            size="large"
            onClick={handleUpgrade}
            startIcon={<UpgradeIcon />}
            sx={{ mt: 2 }}
          >
            Nâng cấp lên {recommendedTierName}
          </Button>
        )}
      </Box>
    </Paper>
  );
};

/**
 * Protected Premium Feature Component
 * Shortcut for premium-only features
 */
export const ProtectedPremiumFeature = ({ children, ...props }) => {
  return (
    <ProtectedFeature
      feature="FORUM_ACCESS" // Use any premium feature as check
      fallbackMessage="Tính năng này chỉ dành cho thành viên Premium. Nâng cấp ngay để truy cập."
      {...props}
    >
      {children}
    </ProtectedFeature>
  );
};
