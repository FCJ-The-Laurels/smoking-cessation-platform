import { useMemo } from 'react';
import { useDashboardData } from './dashboard/useDashboardData';
import {
  SUBSCRIPTION_TIERS,
  SUBSCRIPTION_STATUS,
  hasFeatureAccess,
} from '../constants/subscriptionTiers';

/**
 * Hook to get user's subscription tier and check feature access
 *
 * Data sources:
 * - Subscription tier, status, payment info → User Service (via dashboard)
 * - Trial info (isTrial, trialRemainingDays) → Program Service (via dashboard)
 *
 * @returns {object} Subscription tier info and helpers
 */
export const useSubscriptionTier = () => {
  const { data: dashboardData, isLoading } = useDashboardData();

  const subscriptionInfo = useMemo(() => {
    if (!dashboardData?.activeProgram) {
      return {
        tier: null,
        status: null,
        isTrial: false,
        trialRemainingDays: 0,
        isActive: false,
        expiresAt: null,
      };
    }

    const { activeProgram, subscription, userInfo } = dashboardData;

    // Subscription from merged dashboard data (User Service overrides Program Service mock)
    // Fallback to BASIC if still not available
    const subscriptionTier = subscription?.tier || userInfo?.subscriptionTier || SUBSCRIPTION_TIERS.BASIC;
    const subscriptionStatus = subscription?.status || userInfo?.subscriptionStatus || SUBSCRIPTION_STATUS.ACTIVE;
    const subscriptionExpiresAt = subscription?.expiresAt || userInfo?.subscriptionExpiresAt || null;

    // Trial info from Program Service (activeProgram)
    const isTrial = activeProgram.isTrial === true;
    const trialRemainingDays = activeProgram.trialRemainingDays || 0;
    const trialExpiresAt = activeProgram.trialEndExpected || null;

    // Check if trial is expired
    const isTrialExpired = isTrial && trialRemainingDays <= 0;

    // Check if subscription is active
    const active = !isTrialExpired && (
      subscriptionStatus === SUBSCRIPTION_STATUS.ACTIVE ||
      subscriptionStatus === 'TRIALING'
    );

    return {
      tier: subscriptionTier,
      status: subscriptionStatus,
      isTrial,
      trialRemainingDays,
      trialExpiresAt,
      isActive: active,
      isTrialExpired,
      expiresAt: subscriptionExpiresAt,
      paymentMethod: userInfo.paymentMethod,
      lastPaymentDate: userInfo.lastPaymentDate,
      nextBillingDate: userInfo.nextBillingDate,
      autoRenewal: userInfo.autoRenewal,
      programId: activeProgram.id,
    };
  }, [dashboardData]);

  /**
   * Check if user has access to a feature
   * @param {string} feature - Feature key from FEATURE_ACCESS
   * @returns {boolean}
   */
  const canAccessFeature = (feature) => {
    if (!subscriptionInfo.tier) return false;
    if (!subscriptionInfo.isActive) return false;
    return hasFeatureAccess(subscriptionInfo.tier, feature);
  };

  /**
   * Check if user needs to upgrade for a feature
   * @param {string} feature - Feature key from FEATURE_ACCESS
   * @returns {boolean}
   */
  const needsUpgrade = (feature) => {
    if (!subscriptionInfo.tier) return true;
    return !hasFeatureAccess(subscriptionInfo.tier, feature);
  };

  /**
   * Check if user is on premium tier
   * @returns {boolean}
   */
  const isPremium = () => {
    return subscriptionInfo.tier === SUBSCRIPTION_TIERS.PREMIUM;
  };

  /**
   * Check if user is on trial
   * @returns {boolean}
   */
  const isOnTrial = () => {
    return subscriptionInfo.isTrial && subscriptionInfo.isActive;
  };

  /**
   * Check if user can upgrade
   * @returns {boolean}
   */
  const canUpgrade = () => {
    const { tier } = subscriptionInfo;

    // Already on VIP - highest tier, cannot upgrade
    if (tier === SUBSCRIPTION_TIERS.VIP) return false;

    // BASIC or PREMIUM can upgrade to VIP
    if (tier === SUBSCRIPTION_TIERS.BASIC || tier === SUBSCRIPTION_TIERS.PREMIUM) return true;

    // Trial or no tier - can upgrade
    return true;
  };

  /**
   * Get recommended upgrade tier
   * @returns {string|null}
   */
  const getRecommendedUpgrade = () => {
    const { tier } = subscriptionInfo;

    // Already VIP - no upgrade available
    if (tier === SUBSCRIPTION_TIERS.VIP) return null;

    // Everyone else upgrades to VIP
    return SUBSCRIPTION_TIERS.VIP;
  };

  return {
    ...subscriptionInfo,
    canAccessFeature,
    needsUpgrade,
    isPremium,
    isOnTrial,
    canUpgrade,
    getRecommendedUpgrade,
    isLoading,
    hasActiveSubscription: subscriptionInfo.isActive,
  };
};
