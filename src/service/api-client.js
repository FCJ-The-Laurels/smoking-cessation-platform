import axios from 'axios';

/**
 * API Client Factory với Dependency Injection
 * Cho phép inject authService từ bên ngoài để dễ test và maintain
 */
class ApiClientFactory {
  constructor(authService, config = {}) {
    this.authService = authService;
    this.config = {
      baseURL: config.baseURL || import.meta.env.VITE_API_BASE_URL || 'https://api.yourdomain.com',
      timeout: config.timeout || parseInt(import.meta.env.VITE_API_TIMEOUT) || 30000,
      debug: config.debug || import.meta.env.VITE_DEBUG_MODE === 'true',
    };
    
    this.client = this.createClient();
  }

  /**
   * Tạo axios instance với interceptors
   */
  createClient() {
    const client = axios.create({
      baseURL: this.config.baseURL,
      timeout: this.config.timeout,
      headers: {
        'Content-Type': 'application/json',
      },
    });

    // Request Interceptor - Inject token tự động
    client.interceptors.request.use(
      (config) => this.handleRequest(config),
      (error) => this.handleRequestError(error)
    );

    // Response Interceptor - Xử lý lỗi và refresh token
    client.interceptors.response.use(
      (response) => this.handleResponse(response),
      (error) => this.handleResponseError(error)
    );

    return client;
  }

  /**
   * Handle request - Inject Authorization token
   * NOTE: X-User-Id is automatically injected by API Gateway from token
   */
  handleRequest(config) {
    // Inject authService để lấy token
    const token = this.authService.getIdToken();

    if (token && !this.authService.isTokenExpired()) {
      config.headers.Authorization = `Bearer ${token}`;

      // API Gateway will automatically inject X-User-Id from context.authorizer.claims.sub
      // Frontend should NOT inject it to avoid "UUID string too large" error
    }

    // Debug log
    if (this.config.debug) {
      console.log('🔵 API Request:', {
        method: config.method?.toUpperCase(),
        url: config.url,
        hasToken: !!token,
      });
    }

    return config;
  }

  /**
   * Handle request error
   */
  handleRequestError(error) {
    console.error('❌ Request Error:', error);
    return Promise.reject(error);
  }

  /**
   * Handle response success
   */
  handleResponse(response) {
    if (this.config.debug) {
      console.log('🟢 API Response:', {
        status: response.status,
        url: response.config.url,
      });
    }
    return response;
  }

  /**
   * Handle response error - Auto retry với refresh token
   */
  async handleResponseError(error) {
    const originalRequest = error.config;

    // Nếu lỗi 401 và chưa retry
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        // Inject authService để refresh token
        const newTokens = await this.authService.refreshSession();
        
        // Cập nhật token mới và retry request
        originalRequest.headers.Authorization = `Bearer ${newTokens.idToken}`;
        return this.client(originalRequest);
      } catch (refreshError) {
        // Nếu refresh thất bại, logout
        this.authService.signOut();
        
        if (typeof window !== 'undefined') {
          window.location.href = '/';
        }
        
        return Promise.reject(refreshError);
      }
    }

    // Xử lý các lỗi khác
    const errorMessage = this.handleApiError(error);
    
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

  /**
   * Helper function để xử lý error messages
   */
  handleApiError(error) {
    if (error.response) {
      const data = error.response.data;
      return data?.message || data?.error || `HTTP Error ${error.response.status}`;
    } else if (error.request) {
      return 'Không thể kết nối đến server. Vui lòng kiểm tra kết nối mạng.';
    } else {
      return error.message || 'Đã xảy ra lỗi không xác định';
    }
  }

  /**
   * Get axios client instance
   */
  getClient() {
    return this.client;
  }

  /**
   * Convenience methods với auto data extraction
   */
  async get(url, config) {
    const response = await this.client.get(url, config);
    return response.data;
  }

  async post(url, data, config) {
    const response = await this.client.post(url, data, config);
    return response.data;
  }

  async put(url, data, config) {
    const response = await this.client.put(url, data, config);
    return response.data;
  }

  async patch(url, data, config) {
    const response = await this.client.patch(url, data, config);
    return response.data;
  }

  async delete(url, config) {
    const response = await this.client.delete(url, config);
    return response.data;
  }
}

/**
 * Factory function để tạo API client với injected dependencies
 */
export function createApiClient(authService, config = {}) {
  return new ApiClientFactory(authService, config);
}

/**
 * Default instance với authService import
 * (Backward compatibility)
 */
import authService from './auth-service';
const defaultApiClient = new ApiClientFactory(authService);

export default defaultApiClient.getClient();

// Export convenience methods
export const api = {
  get: (url, config) => defaultApiClient.get(url, config),
  post: (url, data, config) => defaultApiClient.post(url, data, config),
  put: (url, data, config) => defaultApiClient.put(url, data, config),
  patch: (url, data, config) => defaultApiClient.patch(url, data, config),
  delete: (url, config) => defaultApiClient.delete(url, config),
};

// Export endpoints
export const endpoints = {
  user: {
    profile: '/user/profile',
    updateProfile: '/user/profile',
    preferences: '/user/preferences',
  },
  
  progress: {
    list: '/progress',
    create: '/progress',
    update: (id) => `/progress/${id}`,
    delete: (id) => `/progress/${id}`,
    stats: '/progress/stats',
  },
  
  community: {
    posts: '/community/posts',
    createPost: '/community/posts',
    comments: (postId) => `/community/posts/${postId}/comments`,
  },
  
  coach: {
    chat: '/coach/chat',
    suggestions: '/coach/suggestions',
    motivationalQuote: '/coach/quote',
  },
};
