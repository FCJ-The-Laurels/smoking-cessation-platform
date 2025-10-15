/**
 * Cookie Consent Utilities
 * Các helper functions để kiểm tra và sử dụng cookie consent
 */

/**
 * Lấy cookie consent preferences của user
 * @returns {Object|null} Cookie consent preferences hoặc null nếu chưa có
 */
export const getCookieConsent = () => {
  const consent = localStorage.getItem('cookieConsent');
  return consent ? JSON.parse(consent) : null;
};

/**
 * Kiểm tra xem user đã đồng ý cookie chưa
 * @returns {boolean}
 */
export const hasGivenConsent = () => {
  return getCookieConsent() !== null;
};

/**
 * Kiểm tra xem một loại cookie cụ thể có được cho phép không
 * @param {string} category - 'necessary' | 'functional' | 'analytics' | 'marketing'
 * @returns {boolean}
 */
export const isCookieAllowed = (category) => {
  const consent = getCookieConsent();
  
  if (!consent) return false;
  
  // Necessary cookies luôn được phép
  if (category === 'necessary') return true;
  
  return consent[category] === true;
};

/**
 * Xóa cookie consent (dùng khi user muốn reset preferences)
 */
export const clearCookieConsent = () => {
  localStorage.removeItem('cookieConsent');
};

/**
 * Update cookie consent preferences
 * @param {Object} preferences - Cookie preferences object
 */
export const updateCookieConsent = (preferences) => {
  const consent = {
    ...preferences,
    timestamp: new Date().toISOString(),
  };
  localStorage.setItem('cookieConsent', JSON.stringify(consent));
  
  // Trigger event
  window.dispatchEvent(new CustomEvent('cookieConsentUpdated', { detail: consent }));
};

/**
 * Lắng nghe sự kiện cookie consent được cấp
 * @param {Function} callback - Callback function nhận consent object
 */
export const onCookieConsentGiven = (callback) => {
  const handler = (event) => callback(event.detail);
  window.addEventListener('cookieConsentGiven', handler);
  
  // Return cleanup function
  return () => window.removeEventListener('cookieConsentGiven', handler);
};

/**
 * Lắng nghe sự kiện cookie consent được cập nhật
 * @param {Function} callback - Callback function nhận consent object
 */
export const onCookieConsentUpdated = (callback) => {
  const handler = (event) => callback(event.detail);
  window.addEventListener('cookieConsentUpdated', handler);
  
  // Return cleanup function
  return () => window.removeEventListener('cookieConsentUpdated', handler);
};

/**
 * Kiểm tra và khởi tạo analytics/tracking chỉ khi được phép
 */
export const initializeAnalytics = () => {
  if (!isCookieAllowed('analytics')) {
    console.log('📊 Analytics cookies bị vô hiệu hóa bởi user');
    return;
  }
  
  // Initialize Google Analytics, Mixpanel, etc.
  console.log('📊 Khởi tạo Analytics...');
  
  // Example: Google Analytics
  // if (window.gtag) {
  //   window.gtag('consent', 'update', {
  //     analytics_storage: 'granted'
  //   });
  // }
};

/**
 * Kiểm tra và khởi tạo marketing/advertising chỉ khi được phép
 */
export const initializeMarketing = () => {
  if (!isCookieAllowed('marketing')) {
    console.log('📢 Marketing cookies bị vô hiệu hóa bởi user');
    return;
  }
  
  // Initialize Facebook Pixel, Google Ads, etc.
  console.log('📢 Khởi tạo Marketing tools...');
  
  // Example: Google Ads
  // if (window.gtag) {
  //   window.gtag('consent', 'update', {
  //     ad_storage: 'granted',
  //     ad_user_data: 'granted',
  //     ad_personalization: 'granted'
  //   });
  // }
};

/**
 * Xử lý cookie consent khi app khởi động
 */
export const handleCookieConsentOnLoad = () => {
  const consent = getCookieConsent();
  
  if (!consent) {
    console.log('🍪 Chưa có cookie consent, đợi user lựa chọn...');
    return;
  }
  
  console.log('🍪 Cookie consent đã được lưu:', consent);
  
  // Khởi tạo các services dựa trên consent
  if (consent.analytics) {
    initializeAnalytics();
  }
  
  if (consent.marketing) {
    initializeMarketing();
  }
  
  if (consent.functional) {
    console.log('⚙️ Functional cookies được bật');
  }
};

// Export default object với tất cả functions
export default {
  getCookieConsent,
  hasGivenConsent,
  isCookieAllowed,
  clearCookieConsent,
  updateCookieConsent,
  onCookieConsentGiven,
  onCookieConsentUpdated,
  initializeAnalytics,
  initializeMarketing,
  handleCookieConsentOnLoad,
};
