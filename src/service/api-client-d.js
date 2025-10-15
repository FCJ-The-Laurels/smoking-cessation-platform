import axios from 'axios';
import authService from './auth-service';

// API Configuration
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://api.yourdomain.com';
const API_TIMEOUT = parseInt(import.meta.env.VITE_API_TIMEOUT) || 30000;

// Tạo axios instance
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor - Tự động thêm token vào header
apiClient.interceptors.request.use(
  (config) => {
    const token = authService.getIdToken();
    
    if (token && !authService.isTokenExpired()) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Debug log trong development
    if (import.meta.env.VITE_DEBUG_MODE === 'true') {
      console.log('🔵 API Request:', {
        method: config.method?.toUpperCase(),
        url: config.url,
        hasToken: !!token,
      });
    }

    return config;
  },
  (error) => {
    console.error('❌ Request Error:', error);
    return Promise.reject(error);
  }
);

// Response Interceptor - Xử lý lỗi và refresh token
apiClient.interceptors.response.use(
  (response) => {
    // Debug log trong development
    if (import.meta.env.VITE_DEBUG_MODE === 'true') {
      console.log('🟢 API Response:', {
        status: response.status,
        url: response.config.url,
      });
    }
    return response;
  },
  async (error) => {
    const originalRequest = error.config;

    // Nếu lỗi 401 và chưa retry
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        // Thử refresh token
        const newTokens = await authService.refreshSession();
        
        // Cập nhật token mới vào request và retry
        originalRequest.headers.Authorization = `Bearer ${newTokens.idToken}`;
        return apiClient(originalRequest);
      } catch (refreshError) {
        // Nếu refresh token thất bại, logout user
        authService.signOut();
        
        // Redirect về trang login (hoặc dispatch logout action)
        if (typeof window !== 'undefined') {
          window.location.href = '/';
        }
        
        return Promise.reject(refreshError);
      }
    }

    // Xử lý các lỗi khác
    const errorMessage = handleApiError(error);
    
    console.error('❌ API Error:', {
      status: error.response?.status,
      message: errorMessage,
      url: error.config?.url,
    });

    return Promise.reject({
      status: error.response?.status,
      message: errorMessage,
      originalError: error,
    });
  }
);

// Helper function để xử lý error messages
function handleApiError(error) {
  if (error.response) {
    // Server responded with error status
    const data = error.response.data;
    return data?.message || data?.error || `HTTP Error ${error.response.status}`;
  } else if (error.request) {
    // Request made but no response
    return 'Không thể kết nối đến server. Vui lòng kiểm tra kết nối mạng.';
  } else {
    // Error in request setup
    return error.message || 'Đã xảy ra lỗi không xác định';
  }
}

// Export API client và các helper functions
export default apiClient;

// API wrapper functions
export const api = {
  get: (url, config) => 
    apiClient.get(url, config).then(res => res.data),
  
  post: (url, data, config) => 
    apiClient.post(url, data, config).then(res => res.data),
  
  put: (url, data, config) => 
    apiClient.put(url, data, config).then(res => res.data),
  
  patch: (url, data, config) => 
    apiClient.patch(url, data, config).then(res => res.data),
  
  delete: (url, config) => 
    apiClient.delete(url, config).then(res => res.data),
};

// Example API endpoints (có thể tách ra file riêng)
export const endpoints = {
  // User endpoints
  user: {
    profile: '/user/profile',
    updateProfile: '/user/profile',
    preferences: '/user/preferences',
  },
  
  // Progress tracking endpoints
  progress: {
    list: '/progress',
    create: '/progress',
    update: (id) => `/progress/${id}`,
    delete: (id) => `/progress/${id}`,
    stats: '/progress/stats',
  },
  
  // Community endpoints
  community: {
    posts: '/community/posts',
    createPost: '/community/posts',
    comments: (postId) => `/community/posts/${postId}/comments`,
  },
  
  // AI Coach endpoints
  coach: {
    chat: '/coach/chat',
    suggestions: '/coach/suggestions',
    motivationalQuote: '/coach/quote',
  },
};

// Example usage:
// import { api, endpoints } from './api-client';
// 
// // GET request
// const profile = await api.get(endpoints.user.profile);
// 
// // POST request
// const newPost = await api.post(endpoints.community.createPost, { title: 'Hello', content: 'World' });
//
// // With error handling
// try {
//   const stats = await api.get(endpoints.progress.stats);
// } catch (error) {
//   console.error(error.message);
// }
