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
   * Decode JWT token to extract claims
   * @param {string} token - JWT token
   * @returns {object} Decoded payload
   */
  decodeJwtToken(token) {
    try {
      const base64Url = token.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split('')
          .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
          .join('')
      );
      return JSON.parse(jsonPayload);
    } catch (error) {
      console.error('Failed to decode JWT token:', error);
      return null;
    }
  }

  /**
   * Handle request - Inject Authorization token and custom headers
   * Fix for 403/500 errors: Backend requires X-User-Id and X-User-Group headers
   *
   * EXCEPTION: /api/user-info endpoint only needs JWT token (no custom headers)
   */
  handleRequest(config) {
    // Inject authService để lấy token
    const token = this.authService.getIdToken();

    if (token && !this.authService.isTokenExpired()) {
      config.headers.Authorization = `Bearer ${token}`;

      // Check if this endpoint needs custom headers
      // ONLY specific blog endpoints that extract user info from JWT token
      // All other endpoints (including /api/user-info/*) NEED X-User-Id header
      const skipCustomHeaders = config.url && (
        config.url.includes('/api/blogs') ||
        config.url.includes('/blogs')
      );

      if (skipCustomHeaders) {
        // Skip custom headers for blogs endpoints only
        if (this.config.debug) {
          console.log('🔵 Skipping custom headers for:', config.url);
        }
        return config;
      }

      // Decode JWT token to extract user claims
      const claims = this.decodeJwtToken(token);

      if (claims) {
        // Inject X-User-Id header (from 'sub' claim)
        if (claims.sub) {
          config.headers['X-User-Id'] = claims.sub;
        }

        // Check if endpoint needs X-User-Group
        // User-info endpoints ONLY need X-User-Id (no X-User-Group)
        const isUserInfoEndpoint = config.url && config.url.includes('/user-info');

        if (isUserInfoEndpoint) {
          // DELETE X-User-Group header for user-info endpoints
          delete config.headers['X-User-Group'];
        } else {
          // Inject X-User-Group header (from 'cognito:groups' claim)
          // Backend expects: "CUSTOMER", "COACH", or "ADMIN"
          if (claims['cognito:groups'] && claims['cognito:groups'].length > 0) {
            // Take first group and convert to uppercase
            const group = claims['cognito:groups'][0].toUpperCase();
            config.headers['X-User-Group'] = group;
          } else {
            // Default to CUSTOMER if no groups found
            config.headers['X-User-Group'] = 'CUSTOMER';
          }
        }

        // Optional: Inject X-User-Tier if available
        if (claims['custom:tier']) {
          config.headers['X-User-Tier'] = claims['custom:tier'];
        }
      }
    }

    // Debug log
    if (this.config.debug) {
      console.log('🔵 API Request:', {
        method: config.method?.toUpperCase(),
        url: config.url,
        hasToken: !!token,
        headers: {
          'X-User-Id': config.headers['X-User-Id'],
          'X-User-Group': config.headers['X-User-Group'],
        },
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

        // Check if this endpoint needs custom headers
        // ONLY specific blog endpoints that extract user info from JWT token
        const skipCustomHeaders = originalRequest.url && (
          originalRequest.url.includes('/api/blogs') ||
          originalRequest.url.includes('/blogs')
        );

        if (!skipCustomHeaders) {
          // Decode new token and inject custom headers (skip only for blogs)
          const claims = this.decodeJwtToken(newTokens.idToken);
          if (claims) {
            if (claims.sub) {
              originalRequest.headers['X-User-Id'] = claims.sub;
            }

            // User-info endpoints ONLY need X-User-Id (no X-User-Group)
            const isUserInfoEndpoint = originalRequest.url && originalRequest.url.includes('/user-info');

            if (isUserInfoEndpoint) {
              // DELETE X-User-Group header for user-info endpoints
              delete originalRequest.headers['X-User-Group'];
            } else {
              if (claims['cognito:groups'] && claims['cognito:groups'].length > 0) {
                const group = claims['cognito:groups'][0].toUpperCase();
                originalRequest.headers['X-User-Group'] = group;
              } else {
                originalRequest.headers['X-User-Group'] = 'CUSTOMER';
              }
            }
          }
        }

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
