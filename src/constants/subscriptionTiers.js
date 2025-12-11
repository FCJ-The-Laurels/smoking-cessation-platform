/**
 * Subscription Tier Constants
 * Based on BUSINESS_RULES.md
 */

export const SUBSCRIPTION_TIERS = {
  TRIAL: 'TRIAL',
  BASIC: 'BASIC',
  PREMIUM: 'PREMIUM',
  VIP: 'VIP',
};

export const SUBSCRIPTION_STATUS = {
  ACTIVE: 'ACTIVE',
  EXPIRED: 'EXPIRED',
  PAUSED: 'PAUSED',
  CANCELLED: 'CANCELLED',
};

// Pricing in VND
export const SUBSCRIPTION_PRICING = {
  [SUBSCRIPTION_TIERS.TRIAL]: {
    price: 0,
    duration: 7, // days
    name: 'Dùng thử miễn phí',
    features: [
      'Truy cập đầy đủ tính năng trong 7 ngày',
      'Chọn coach hỗ trợ',
      'Chat 1-1 với coach',
      'Daily tasks và streak tracking',
      'Quiz và đánh giá tiến độ',
    ],
  },
  [SUBSCRIPTION_TIERS.BASIC]: {
    price: 500000, // 500k VND
    duration: 30, // days
    name: 'Gói Cơ Bản',
    features: [
      'Chọn coach hỗ trợ cá nhân',
      'Chat 1-1 với coach không giới hạn',
      'Daily tasks và streak tracking',
      'Quiz và đánh giá tiến độ',
      'Badges và điểm thành tích',
      'Theo dõi smoke events',
    ],
  },
  [SUBSCRIPTION_TIERS.PREMIUM]: {
    price: 550000, // 550k VND (500k + 50k)
    duration: 30, // days
    name: 'Gói Premium',
    features: [
      'Tất cả tính năng gói Cơ Bản',
      'Truy cập diễn đàn cộng đồng',
      'Tìm bạn đồng hành',
      'Chia sẻ progress công khai',
      'Xem leaderboard',
      'Tham gia thảo luận nhóm',
    ],
  },
};

// Feature access control
export const FEATURE_ACCESS = {
  COACH_SELECTION: [SUBSCRIPTION_TIERS.TRIAL, SUBSCRIPTION_TIERS.BASIC, SUBSCRIPTION_TIERS.PREMIUM],
  CHAT_WITH_COACH: [SUBSCRIPTION_TIERS.TRIAL, SUBSCRIPTION_TIERS.BASIC, SUBSCRIPTION_TIERS.PREMIUM],
  DAILY_TASKS: [SUBSCRIPTION_TIERS.TRIAL, SUBSCRIPTION_TIERS.BASIC, SUBSCRIPTION_TIERS.PREMIUM],
  STREAK_TRACKING: [SUBSCRIPTION_TIERS.TRIAL, SUBSCRIPTION_TIERS.BASIC, SUBSCRIPTION_TIERS.PREMIUM],
  QUIZ: [SUBSCRIPTION_TIERS.TRIAL, SUBSCRIPTION_TIERS.BASIC, SUBSCRIPTION_TIERS.PREMIUM],
  SMOKE_EVENTS: [SUBSCRIPTION_TIERS.TRIAL, SUBSCRIPTION_TIERS.BASIC, SUBSCRIPTION_TIERS.PREMIUM],
  BADGES: [SUBSCRIPTION_TIERS.TRIAL, SUBSCRIPTION_TIERS.BASIC, SUBSCRIPTION_TIERS.PREMIUM],

  // Premium only features
  FORUM_ACCESS: [SUBSCRIPTION_TIERS.PREMIUM],
  FIND_COMPANION: [SUBSCRIPTION_TIERS.PREMIUM],
  SHARE_PROGRESS: [SUBSCRIPTION_TIERS.PREMIUM],
  LEADERBOARD: [SUBSCRIPTION_TIERS.PREMIUM],
};

/**
 * Check if user has access to a feature based on subscription tier
 * @param {string} tier - User's subscription tier
 * @param {string} feature - Feature key from FEATURE_ACCESS
 * @returns {boolean}
 */
export const hasFeatureAccess = (tier, feature) => {
  const allowedTiers = FEATURE_ACCESS[feature];
  if (!allowedTiers) return false;
  return allowedTiers.includes(tier);
};

/**
 * Check if subscription tier is active (not expired/paused)
 * @param {object} subscription - Subscription object with status and expiresAt
 * @returns {boolean}
 */
export const isSubscriptionActive = (subscription) => {
  if (!subscription) return false;

  const { status, expiresAt } = subscription;

  // Check status
  if (status !== SUBSCRIPTION_STATUS.ACTIVE) return false;

  // Check expiration date
  if (expiresAt) {
    const expirationDate = new Date(expiresAt);
    const now = new Date();
    if (expirationDate < now) return false;
  }

  return true;
};

/**
 * Get subscription tier display name
 * @param {string} tier - Subscription tier
 * @returns {string}
 */
export const getSubscriptionTierName = (tier) => {
  return SUBSCRIPTION_PRICING[tier]?.name || 'Unknown';
};

/**
 * Get subscription price
 * @param {string} tier - Subscription tier
 * @returns {number}
 */
export const getSubscriptionPrice = (tier) => {
  return SUBSCRIPTION_PRICING[tier]?.price || 0;
};

/**
 * Format price in VND
 * @param {number} price - Price in VND
 * @returns {string}
 */
export const formatPrice = (price) => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(price);
};
