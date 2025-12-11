/**
 * API Configuration
 * Centralized API endpoints và base URLs
 */

// Base URLs
export const API_BASE_URLS = {
  // Backend API - API Gateway endpoint (no trailing /api - endpoints already have /api prefix)
  backend: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000',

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
    // Basic profile - DEPRECATED, use userService methods instead
    // profile: `${API_BASE_URLS.backend}/api/user-info/by-user-id`, // Deprecated: Use user.info instead
    // updateProfile: `${API_BASE_URLS.backend}/api/user-info/by-user-id`, // Deprecated: Use updateUserInfoByUserId
    uploadAvatar: `${API_BASE_URLS.backend}/user/avatar`, // TODO: Not implemented yet
    changePassword: `${API_BASE_URLS.backend}/user/change-password`, // TODO: Not implemented yet
    deleteAccount: `${API_BASE_URLS.backend}/user/delete`, // TODO: Not implemented yet

    // User Info CRUD operations
    info: `${API_BASE_URLS.backend}/api/user-info/by-user-id`, // GET by user ID (from token)
    createInfo: `${API_BASE_URLS.backend}/api/user-info`, // POST create with data
    createEmptyInfo: `${API_BASE_URLS.backend}/api/user-info/empty`, // POST create empty
    getInfoById: (id) => `${API_BASE_URLS.backend}/api/user-info/${id}`, // GET by record ID
    // Backend không có /user/{id}, dùng by-user-id
    getInfoByUserId: (userId) => `${API_BASE_URLS.backend}/api/user-info/by-user-id`, // GET by Cognito userId (from token)
    updateInfo: (id) => `${API_BASE_URLS.backend}/api/user-info/${id}`, // PUT full update by record ID
    patchInfo: (id) => `${API_BASE_URLS.backend}/api/user-info/${id}`, // PATCH partial update by record ID
    patchInfoByUserId: `${API_BASE_URLS.backend}/api/user-info`, // PATCH partial update by user ID (from X-User-Id header)
    deleteInfo: (id) => `${API_BASE_URLS.backend}/api/user-info/${id}`, // DELETE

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

  // File Upload endpoints (Lambda S3 Upload)
  fileUpload: {
    // Lambda function endpoint via API Gateway
    getPresignedUrl: import.meta.env.VITE_FILE_UPLOAD_ENDPOINT || 'https://your-api-gateway-endpoint/upload',

    // S3 bucket info
    bucket: 'leaflungs-images',
    region: 'ap-southeast-1',

    // File constraints
    maxFileSize: 50 * 1024 * 1024, // 50MB
    allowedTypes: {
      images: ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp', 'image/svg+xml'],
      documents: ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
      audio: ['audio/mpeg', 'audio/mp3', 'audio/wav', 'audio/webm', 'audio/ogg'],
      video: ['video/mp4', 'video/mpeg', 'video/webm'],
      text: ['text/plain', 'text/markdown', 'text/html', 'application/json'],
      archives: ['application/zip', 'application/x-rar-compressed'],
    },
  },

  // Admin Operations (Lambda via API Gateway với Cognito Authorizer)
  adminOperations: {
    // Base URL - set via environment variable hoặc default
    baseUrl: import.meta.env.VITE_ADMIN_API_URL || 'https://v7agf76rrh.execute-api.ap-southeast-1.amazonaws.com/prod',

    // Coaches management endpoints
    coaches: {
      list: (baseUrl) => `${baseUrl || import.meta.env.VITE_ADMIN_API_URL || 'https://v7agf76rrh.execute-api.ap-southeast-1.amazonaws.com/prod'}/admin/coaches`,
      assign: (baseUrl) => `${baseUrl || import.meta.env.VITE_ADMIN_API_URL || 'https://v7agf76rrh.execute-api.ap-southeast-1.amazonaws.com/prod'}/admin/coaches`,
      remove: (baseUrl) => `${baseUrl || import.meta.env.VITE_ADMIN_API_URL || 'https://v7agf76rrh.execute-api.ap-southeast-1.amazonaws.com/prod'}/admin/coaches`,
    },

    // Users list endpoint (để admin chọn user để assign coach)
    users: {
      list: (baseUrl) => `${baseUrl || import.meta.env.VITE_ADMIN_API_URL || 'https://v7agf76rrh.execute-api.ap-southeast-1.amazonaws.com/prod'}/admin/users`,
    },
  },

  // ========================================
  // PROGRAM API (NEW - Smoking Cessation Program)
  // ========================================
  program: {
    // Flow 1: Onboarding
    onboarding: {
      baselineQuiz: `${API_BASE_URLS.backend}/api/onboarding/baseline/quiz`,
      submitBaseline: `${API_BASE_URLS.backend}/api/onboarding/baseline`,
      planTemplates: `${API_BASE_URLS.backend}/api/plan-templates`,
      planTemplate: (id) => `${API_BASE_URLS.backend}/api/plan-templates/${id}`,
    },

    // Flow 2: Enrollment
    enrollment: {
      createProgram: `${API_BASE_URLS.backend}/v1/programs`,
      activeProgram: `${API_BASE_URLS.backend}/v1/programs/active`,
      history: `${API_BASE_URLS.backend}/v1/programs`, // Get all programs (history)
    },

    // Flow 3: Dashboard & Home Screen ⭐ MOST IMPORTANT
    dashboard: {
      me: `${API_BASE_URLS.backend}/api/me`,
      badges: `${API_BASE_URLS.backend}/api/me/badges`,
      allBadges: `${API_BASE_URLS.backend}/api/me/badges/all`,
    },

    // Flow 3.2: Progress Detail
    progress: {
      detail: (programId) => `${API_BASE_URLS.backend}/api/programs/${programId}/progress`,
    },

    // Flow 4: Daily Tasks
    dailyTasks: {
      today: (programId) => `${API_BASE_URLS.backend}/api/programs/${programId}/steps/today`,
      contentModule: (code) => `${API_BASE_URLS.backend}/api/modules/by-code/${code}`,
      updateStatus: (programId, stepId) => `${API_BASE_URLS.backend}/api/programs/${programId}/steps/${stepId}/status`,
      skip: (programId, stepId) => `${API_BASE_URLS.backend}/api/programs/${programId}/steps/${stepId}/skip`,
    },

    // Flow 5: Quiz Engine
    quiz: {
      list: `${API_BASE_URLS.backend}/v1/me/quizzes`,
      open: (templateId) => `${API_BASE_URLS.backend}/v1/me/quizzes/${templateId}/open`,
      saveAnswer: (attemptId) => `${API_BASE_URLS.backend}/v1/me/quizzes/${attemptId}/answer`,
      submit: (attemptId) => `${API_BASE_URLS.backend}/v1/me/quizzes/${attemptId}/submit`,
    },

    // Flow 6: Smoke Events & Streak
    smokeEvents: {
      report: (programId) => `${API_BASE_URLS.backend}/api/programs/${programId}/smoke-events`,
      history: (programId) => `${API_BASE_URLS.backend}/api/programs/${programId}/smoke-events/history`,
      stats: (programId, period) => `${API_BASE_URLS.backend}/api/programs/${programId}/smoke-events/stats?period=${period}`,
      streak: (programId) => `${API_BASE_URLS.backend}/api/programs/${programId}/streak`,
    },

    // Flow 7: Program Management
    management: {
      pause: (id) => `${API_BASE_URLS.backend}/api/programs/${id}/pause`,
      resume: (id) => `${API_BASE_URLS.backend}/api/programs/${id}/resume`,
      end: (id) => `${API_BASE_URLS.backend}/api/programs/${id}/end`,
      trialStatus: (id) => `${API_BASE_URLS.backend}/api/programs/${id}/trial-status`,
    },

    // Subscription & Upgrade
    subscription: {
      upgrade: `${API_BASE_URLS.backend}/api/subscriptions/upgrade`,
      getStatus: `${API_BASE_URLS.backend}/api/subscriptions/me`, // Get subscription status
    },
  },

  // Coach & Chat Service endpoints (Flow 8: Chat System)
  coach: {
    // Customer: get available coaches (Lambda CustomerListCoachesFunction)
    available: `${API_BASE_URLS.backend}/customer/coaches`,

    // Get all coaches (admin only)
    list: `${API_BASE_URLS.backend}/admin/coaches`,

    // Admin add coach
    add: `${API_BASE_URLS.backend}/admin/coaches/add`,

    // Get coach details
    get: (coachId) => `${API_BASE_URLS.backend}/admin/coaches/${coachId}`,
  },

  // Chat Room endpoints
  chat: {
    // Create chat room (auto when selecting coach)
    createRoom: `${API_BASE_URLS.backend}/api/v1/chat-rooms`,

    // Get user's chat rooms
    myRooms: `${API_BASE_URLS.backend}/api/v1/chat-rooms/me`,

    // Get specific chat room
    getRoom: (roomId) => `${API_BASE_URLS.backend}/api/v1/chat-rooms/${roomId}`,

    // Get messages in a room
    getMessages: (roomId) => `${API_BASE_URLS.backend}/api/v1/chat-rooms/${roomId}/messages`,

    // Send message (WebSocket endpoint)
    sendMessage: (roomId) => `/chat.sendMessage/${roomId}`,

    // Subscribe to room messages (WebSocket topic)
    subscribeTopic: (roomId) => `/topic/room/${roomId}`,

    // File upload for chat
    uploadFile: `${API_BASE_URLS.backend}/api/v1/chat/upload`,
  },

  // Payment endpoints (MoMo Integration)
  payment: {
    // Create MoMo payment
    createMoMo: `${API_BASE_URLS.backend}/payment/momo/create`,

    // MoMo IPN callback (backend only)
    momoIPN: `${API_BASE_URLS.backend}/payment/momo/ipn`,

    // Check transaction status
    checkTransaction: (momoTransId) =>
      `${API_BASE_URLS.backend}/api/user-info/check-transaction/${momoTransId}`,

    // Payment history
    history: `${API_BASE_URLS.backend}/api/payments/history`,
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
