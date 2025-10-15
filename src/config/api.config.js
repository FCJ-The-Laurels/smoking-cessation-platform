/**
 * API Configuration
 * Centralized API endpoints và base URLs
 */

// Base URLs
export const API_BASE_URLS = {
  // Backend API (chưa có - sẽ deploy sau)
  backend: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api',

  // AWS Cognito
  cognito: `https://cognito-idp.${import.meta.env.VITE_COGNITO_REGION || 'ap-southeast-1'}.amazonaws.com/`,

  // Vietnam Address API (FREE - không cần token)
  vietnamAddress: 'https://provinces.open-api.vn/api',
};

/**
 * Vietnam Address API Endpoints
 * Documentation: https://provinces.open-api.vn/
 */
export const VIETNAM_ADDRESS_API = {
  // Lấy danh sách 63 tỉnh/thành phố
  provinces: `${API_BASE_URLS.vietnamAddress}/p/`,

  // Lấy quận/huyện theo mã tỉnh (depth=2 để có districts)
  districts: (provinceCode) => `${API_BASE_URLS.vietnamAddress}/p/${provinceCode}?depth=2`,

  // Lấy phường/xã theo mã quận (depth=2 để có wards)
  wards: (districtCode) => `${API_BASE_URLS.vietnamAddress}/d/${districtCode}?depth=2`,

  // Search tỉnh theo tên (dùng query string)
  searchProvinces: (query) => `${API_BASE_URLS.vietnamAddress}/p/search/?q=${encodeURIComponent(query)}`,
};

/**
 * AWS Cognito API Endpoints
 * Được xử lý bởi amazon-cognito-identity-js SDK
 */
export const COGNITO_API = {
  // User Pool configuration
  userPoolId: import.meta.env.VITE_COGNITO_USER_POOL_ID || '',
  clientId: import.meta.env.VITE_COGNITO_CLIENT_ID || '',
  region: import.meta.env.VITE_COGNITO_REGION || 'ap-southeast-1',

  // Cognito endpoints (tự động xử lý bởi SDK)
  endpoints: {
    signUp: 'AWSCognitoIdentityProviderService.SignUp',
    confirmSignUp: 'AWSCognitoIdentityProviderService.ConfirmSignUp',
    resendConfirmationCode: 'AWSCognitoIdentityProviderService.ResendConfirmationCode',
    signIn: 'AWSCognitoIdentityProviderService.InitiateAuth',
    signOut: 'AWSCognitoIdentityProviderService.GlobalSignOut',
    forgotPassword: 'AWSCognitoIdentityProviderService.ForgotPassword',
    confirmForgotPassword: 'AWSCognitoIdentityProviderService.ConfirmForgotPassword',
    getUserAttributes: 'AWSCognitoIdentityProviderService.GetUser',
    updateUserAttributes: 'AWSCognitoIdentityProviderService.UpdateUserAttributes',
  },
};

/**
 * Backend API Endpoints (Sẽ deploy sau)
 * TODO: Update base URL sau khi deploy backend
 */
export const BACKEND_API = {
  // Auth endpoints
  auth: {
    register: `${API_BASE_URLS.backend}/auth/register`,
    login: `${API_BASE_URLS.backend}/auth/login`,
    logout: `${API_BASE_URLS.backend}/auth/logout`,
    refreshToken: `${API_BASE_URLS.backend}/auth/refresh`,
    verifyEmail: `${API_BASE_URLS.backend}/auth/verify-email`,
  },
  
  // User endpoints
  user: {
    // Basic profile
    profile: `${API_BASE_URLS.backend}/user/profile`,
    updateProfile: `${API_BASE_URLS.backend}/user/profile`,
    uploadAvatar: `${API_BASE_URLS.backend}/user/avatar`,
    changePassword: `${API_BASE_URLS.backend}/user/change-password`,
    deleteAccount: `${API_BASE_URLS.backend}/user/delete`,

    // User info (từ bảng user_info)
    info: `${API_BASE_URLS.backend}/user/info`,
    updateInfo: `${API_BASE_URLS.backend}/user/info`,

    // User statistics
    stats: `${API_BASE_URLS.backend}/user/stats`,
    progress: `${API_BASE_URLS.backend}/user/progress`,

    // Preferences
    preferences: `${API_BASE_URLS.backend}/user/preferences`,
    updatePreferences: `${API_BASE_URLS.backend}/user/preferences`,
  },

  // Smoking Profile endpoints (NEW)
  smokingProfile: {
    get: `${API_BASE_URLS.backend}/smoking-profile`,
    create: `${API_BASE_URLS.backend}/smoking-profile`,
    update: `${API_BASE_URLS.backend}/smoking-profile`,
    delete: `${API_BASE_URLS.backend}/smoking-profile`,

    // Quit attempts
    quitAttempts: `${API_BASE_URLS.backend}/smoking-profile/quit-attempts`,
    currentAttempt: `${API_BASE_URLS.backend}/smoking-profile/quit-attempts/current`,
    startQuit: `${API_BASE_URLS.backend}/smoking-profile/quit-attempts/start`,
    endQuit: (id) => `${API_BASE_URLS.backend}/smoking-profile/quit-attempts/${id}/end`,
  },

  // Daily Progress endpoints (NEW)
  dailyProgress: {
    list: `${API_BASE_URLS.backend}/daily-progress`,
    getByDate: (date) => `${API_BASE_URLS.backend}/daily-progress/${date}`,
    create: `${API_BASE_URLS.backend}/daily-progress`,
    update: (id) => `${API_BASE_URLS.backend}/daily-progress/${id}`,
    delete: (id) => `${API_BASE_URLS.backend}/daily-progress/${id}`,

    // Statistics
    summary: `${API_BASE_URLS.backend}/daily-progress/summary`,
    chart: (period) => `${API_BASE_URLS.backend}/daily-progress/chart?period=${period}`, // week, month, year

    // Cravings tracking
    logCraving: `${API_BASE_URLS.backend}/daily-progress/cravings`,
    cravingsHistory: `${API_BASE_URLS.backend}/daily-progress/cravings/history`,
  },

  // Health Metrics endpoints (NEW)
  healthMetrics: {
    list: `${API_BASE_URLS.backend}/health-metrics`,
    latest: `${API_BASE_URLS.backend}/health-metrics/latest`,
    create: `${API_BASE_URLS.backend}/health-metrics`,
    update: (id) => `${API_BASE_URLS.backend}/health-metrics/${id}`,
    delete: (id) => `${API_BASE_URLS.backend}/health-metrics/${id}`,

    // Specific metrics
    getByType: (type) => `${API_BASE_URLS.backend}/health-metrics/type/${type}`,
    chart: (type, period) => `${API_BASE_URLS.backend}/health-metrics/chart/${type}?period=${period}`,

    // Recovery timeline
    recoveryTimeline: `${API_BASE_URLS.backend}/health-metrics/recovery-timeline`,
    milestones: `${API_BASE_URLS.backend}/health-metrics/milestones`,
  },

  // Goals endpoints (NEW)
  goals: {
    list: `${API_BASE_URLS.backend}/goals`,
    get: (id) => `${API_BASE_URLS.backend}/goals/${id}`,
    create: `${API_BASE_URLS.backend}/goals`,
    update: (id) => `${API_BASE_URLS.backend}/goals/${id}`,
    delete: (id) => `${API_BASE_URLS.backend}/goals/${id}`,

    // Goal progress
    updateProgress: (id) => `${API_BASE_URLS.backend}/goals/${id}/progress`,
    complete: (id) => `${API_BASE_URLS.backend}/goals/${id}/complete`,

    // Statistics
    stats: `${API_BASE_URLS.backend}/goals/stats`,
    active: `${API_BASE_URLS.backend}/goals/active`,
    completed: `${API_BASE_URLS.backend}/goals/completed`,
  },

  // Journal endpoints (NEW)
  journal: {
    list: `${API_BASE_URLS.backend}/journal`,
    get: (id) => `${API_BASE_URLS.backend}/journal/${id}`,
    getByDate: (date) => `${API_BASE_URLS.backend}/journal/date/${date}`,
    create: `${API_BASE_URLS.backend}/journal`,
    update: (id) => `${API_BASE_URLS.backend}/journal/${id}`,
    delete: (id) => `${API_BASE_URLS.backend}/journal/${id}`,

    // Mood tracking
    moodHistory: `${API_BASE_URLS.backend}/journal/mood-history`,
    moodStats: `${API_BASE_URLS.backend}/journal/mood-stats`,
  },

  // Achievements endpoints (NEW)
  achievements: {
    all: `${API_BASE_URLS.backend}/achievements`,
    userAchievements: `${API_BASE_URLS.backend}/achievements/user`,
    unlock: (achievementId) => `${API_BASE_URLS.backend}/achievements/${achievementId}/unlock`,

    // Badges
    badges: `${API_BASE_URLS.backend}/achievements/badges`,
    levels: `${API_BASE_URLS.backend}/achievements/levels`,
    progress: `${API_BASE_URLS.backend}/achievements/progress`,
  },
  
  
  // Community endpoints
  community: {
    posts: `${API_BASE_URLS.backend}/community/posts`,
    getPost: (id) => `${API_BASE_URLS.backend}/community/posts/${id}`,
    createPost: `${API_BASE_URLS.backend}/community/posts`,
    updatePost: (id) => `${API_BASE_URLS.backend}/community/posts/${id}`,
    deletePost: (id) => `${API_BASE_URLS.backend}/community/posts/${id}`,

    // Comments
    comments: (postId) => `${API_BASE_URLS.backend}/community/posts/${postId}/comments`,
    addComment: (postId) => `${API_BASE_URLS.backend}/community/posts/${postId}/comments`,
    deleteComment: (postId, commentId) =>
      `${API_BASE_URLS.backend}/community/posts/${postId}/comments/${commentId}`,
    
    // Reactions
    likePost: (postId) => `${API_BASE_URLS.backend}/community/posts/${postId}/like`,
    unlikePost: (postId) => `${API_BASE_URLS.backend}/community/posts/${postId}/unlike`,
  },
  
  // Resources endpoints
  resources: {
    articles: `${API_BASE_URLS.backend}/resources/articles`,
    getArticle: (id) => `${API_BASE_URLS.backend}/resources/articles/${id}`,
    tips: `${API_BASE_URLS.backend}/resources/tips`,
    getTip: (id) => `${API_BASE_URLS.backend}/resources/tips/${id}`,
    videos: `${API_BASE_URLS.backend}/resources/videos`,
    getVideo: (id) => `${API_BASE_URLS.backend}/resources/videos/${id}`,
  },
  
  // Support endpoints
  support: {
    hotlines: `${API_BASE_URLS.backend}/support/hotlines`,
    helpRequests: `${API_BASE_URLS.backend}/support/requests`,
    createHelpRequest: `${API_BASE_URLS.backend}/support/requests`,
    getHelpRequest: (id) => `${API_BASE_URLS.backend}/support/requests/${id}`,
  },
  
  // Admin endpoints (chỉ cho admin users)
  admin: {
    users: `${API_BASE_URLS.backend}/admin/users`,
    getUser: (id) => `${API_BASE_URLS.backend}/admin/users/${id}`,
    updateUser: (id) => `${API_BASE_URLS.backend}/admin/users/${id}`,
    deleteUser: (id) => `${API_BASE_URLS.backend}/admin/users/${id}`,

    analytics: `${API_BASE_URLS.backend}/admin/analytics`,
    reports: `${API_BASE_URLS.backend}/admin/reports`,
  },
} ;

/**
 * External APIs (nếu có)
 */
export const EXTERNAL_API = {
  // Weather API (ví dụ - nếu cần track weather impact on cravings)
  // weather: 'https://api.openweathermap.org/data/2.5/weather',
  
  // Health data APIs
  // fitbit: 'https://api.fitbit.com/1/user',
  // googleFit: 'https://www.googleapis.com/fitness/v1/users/me',
} ;

/**
 * API Request Headers
 */
export const API_HEADERS = {
  json: {
    'Content-Type': 'application/json',
  },
  
  // Cognito headers
  cognito: {
    'Content-Type': 'application/x-amz-json-1.1',
    'Cache-Control': 'no-store',
  },
  
  // Authenticated requests (thêm token vào header)
  withAuth: (token) => ({
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`,
  }),
} ;

/**
 * API Response Status Codes
 */
export const API_STATUS = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  UNPROCESSABLE_ENTITY: 422,
  TOO_MANY_REQUESTS: 429,
  INTERNAL_SERVER_ERROR: 500,
  SERVICE_UNAVAILABLE: 503,
} ;

/**
 * API Error Messages
 */
export const API_ERROR_MESSAGES = {
  NETWORK_ERROR: 'Không thể kết nối đến máy chủ. Vui lòng kiểm tra kết nối internet.',
  TIMEOUT: 'Yêu cầu hết thời gian chờ. Vui lòng thử lại.',
  UNAUTHORIZED: 'Phiên đăng nhập đã hết hạn. Vui lòng đăng nhập lại.',
  FORBIDDEN: 'Bạn không có quyền truy cập tài nguyên này.',
  NOT_FOUND: 'Không tìm thấy dữ liệu yêu cầu.',
  SERVER_ERROR: 'Lỗi máy chủ. Vui lòng thử lại sau.',
  UNKNOWN_ERROR: 'Đã xảy ra lỗi không xác định.',
} ;

/**
 * Validation để check config
 */
export const validateAPIConfig = () => {
  const errors = [];
  
  if (!COGNITO_API.userPoolId) {
    errors.push('Missing VITE_COGNITO_USER_POOL_ID');
  }
  
  if (!COGNITO_API.clientId) {
    errors.push('Missing VITE_COGNITO_CLIENT_ID');
  }
  
  if (!COGNITO_API.region) {
    errors.push('Missing VITE_COGNITO_REGION');
  }
  
  if (errors.length > 0) {
    console.error('⚠️ API Configuration Errors:\n', errors.join('\n'));
    return false;
  }
  
  console.log('✅ API Configuration validated successfully');
  return true;
};

// Auto-validate trong development mode
if (import.meta.env.DEV) {
  validateAPIConfig();
}

// Export tất cả
export default {
  BASE_URLS: API_BASE_URLS,
  VIETNAM_ADDRESS: VIETNAM_ADDRESS_API,
  COGNITO: COGNITO_API,
  BACKEND: BACKEND_API,
  EXTERNAL: EXTERNAL_API,
  HEADERS: API_HEADERS,
  STATUS: API_STATUS,
  ERROR_MESSAGES: API_ERROR_MESSAGES,
  validate: validateAPIConfig,
};
