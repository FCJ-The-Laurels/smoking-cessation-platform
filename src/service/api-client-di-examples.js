/**
 * DEPENDENCY INJECTION EXAMPLES
 * Cách sử dụng Dependency Injection trong dự án
 */

import { createApiClient } from './api-client';
import authService from './auth-service';

// ============================================
// 1. BASIC USAGE - Default Instance
// ============================================

// Import default instance (đã inject authService)
import apiClient, { api, endpoints } from './api-client';

async function getUserProfile() {
  try {
    // Sử dụng như bình thường
    const profile = await api.get(endpoints.user.profile);
    console.log(profile);
  } catch (error) {
    console.error(error.message);
  }
}


// ============================================
// 2. CUSTOM INJECTION - Testing
// ============================================

// Mock authService cho testing
const mockAuthService = {
  getIdToken: () => 'mock-token-123',
  isTokenExpired: () => false,
  refreshSession: async () => ({ idToken: 'new-mock-token' }),
  signOut: () => console.log('Mock sign out'),
};

// Tạo test API client với mock auth
const testApiClient = createApiClient(mockAuthService, {
  baseURL: 'http://localhost:3000',
  timeout: 5000,
  debug: true,
});

async function testWithMock() {
  try {
    const data = await testApiClient.get('/test-endpoint');
    console.log('Test data:', data);
  } catch (error) {
    console.error('Test error:', error);
  }
}


// ============================================
// 3. MULTIPLE INSTANCES - Different APIs
// ============================================

// API cho service thứ nhất (với auth)
const mainApiClient = createApiClient(authService, {
  baseURL: 'https://api.main-service.com',
});

// API cho service thứ hai (cũng dùng cùng auth)
const analyticsApiClient = createApiClient(authService, {
  baseURL: 'https://analytics.service.com',
});

// API public (không cần auth)
const noAuthService = {
  getIdToken: () => null,
  isTokenExpired: () => true,
  refreshSession: async () => ({}),
  signOut: () => {},
};

const publicApiClient = createApiClient(noAuthService, {
  baseURL: 'https://public-api.com',
});


// ============================================
// 4. CUSTOM AUTH SERVICE INJECTION
// ============================================

// Custom AuthService implementation
class CustomAuthService {
  constructor(tokenProvider) {
    this.tokenProvider = tokenProvider;
  }

  getIdToken() {
    return this.tokenProvider.getToken();
  }

  isTokenExpired() {
    return this.tokenProvider.isExpired();
  }

  async refreshSession() {
    return this.tokenProvider.refresh();
  }

  signOut() {
    this.tokenProvider.clear();
  }
}

// Token provider có thể là Redux, Zustand, Context, etc.
const customTokenProvider = {
  getToken: () => localStorage.getItem('custom_token'),
  isExpired: () => Date.now() > parseInt(localStorage.getItem('custom_expiry') || '0'),
  refresh: async () => {
    // Custom refresh logic
    const newToken = await fetch('/refresh-token').then(r => r.json());
    localStorage.setItem('custom_token', newToken.idToken);
    return newToken;
  },
  clear: () => {
    localStorage.removeItem('custom_token');
    localStorage.removeItem('custom_expiry');
  },
};

const customAuthService = new CustomAuthService(customTokenProvider);
const customApiClient = createApiClient(customAuthService);


// ============================================
// 5. REACT HOOK WITH INJECTION
// ============================================

// Custom hook sử dụng injected API client
import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';

function useApiClient() {
  const { authService } = useContext(AuthContext); // Auth từ context
  const [apiClient, setApiClient] = useState(null);

  useEffect(() => {
    // Tạo API client với auth từ context
    const client = createApiClient(authService, {
      baseURL: import.meta.env.VITE_API_BASE_URL,
    });
    setApiClient(client);
  }, [authService]);

  return apiClient;
}

// Sử dụng hook
function MyComponent() {
  const apiClient = useApiClient();

  const fetchData = async () => {
    if (!apiClient) return;
    
    try {
      const data = await apiClient.get('/my-endpoint');
      console.log(data);
    } catch (error) {
      console.error(error);
    }
  };

  return <button onClick={fetchData}>Fetch Data</button>;
}


// ============================================
// 6. TESTING EXAMPLES
// ============================================

// Unit test với Jest/Vitest
describe('API Client with Dependency Injection', () => {
  let mockAuthService;
  let apiClient;

  beforeEach(() => {
    // Setup mock auth service
    mockAuthService = {
      getIdToken: jest.fn(() => 'test-token'),
      isTokenExpired: jest.fn(() => false),
      refreshSession: jest.fn(async () => ({ idToken: 'new-token' })),
      signOut: jest.fn(),
    };

    // Inject mock vào API client
    apiClient = createApiClient(mockAuthService, {
      baseURL: 'http://test-api.com',
    });
  });

  test('should inject token into request headers', async () => {
    // Mock axios response
    const mockData = { id: 1, name: 'Test' };
    jest.spyOn(apiClient.getClient(), 'get').mockResolvedValue({ data: mockData });

    // Call API
    const result = await apiClient.get('/test');

    // Verify token was injected
    expect(mockAuthService.getIdToken).toHaveBeenCalled();
    expect(result).toEqual(mockData);
  });

  test('should refresh token on 401 error', async () => {
    // Mock 401 error then success
    const mockError = {
      response: { status: 401 },
      config: { headers: {} },
    };
    
    jest.spyOn(apiClient.getClient(), 'get')
      .mockRejectedValueOnce(mockError)
      .mockResolvedValueOnce({ data: { success: true } });

    // Call API (should auto-retry with refresh)
    await apiClient.get('/protected');

    // Verify refresh was called
    expect(mockAuthService.refreshSession).toHaveBeenCalled();
  });

  test('should logout on refresh failure', async () => {
    // Mock refresh failure
    mockAuthService.refreshSession.mockRejectedValue(new Error('Refresh failed'));

    const mockError = {
      response: { status: 401 },
      config: { headers: {} },
    };

    jest.spyOn(apiClient.getClient(), 'get').mockRejectedValue(mockError);

    // Should call signOut
    try {
      await apiClient.get('/protected');
    } catch (error) {
      expect(mockAuthService.signOut).toHaveBeenCalled();
    }
  });
});


// ============================================
// 7. INTERCEPTOR INJECTION
// ============================================

// Custom interceptor với dependency injection
class ApiClientWithCustomInterceptors extends ApiClientFactory {
  constructor(authService, config, customInterceptors = {}) {
    super(authService, config);
    
    // Inject custom request interceptors
    if (customInterceptors.request) {
      this.client.interceptors.request.use(
        customInterceptors.request.onFulfilled,
        customInterceptors.request.onRejected
      );
    }

    // Inject custom response interceptors
    if (customInterceptors.response) {
      this.client.interceptors.response.use(
        customInterceptors.response.onFulfilled,
        customInterceptors.response.onRejected
      );
    }
  }
}

// Sử dụng với custom interceptors
const customInterceptors = {
  request: {
    onFulfilled: (config) => {
      // Add custom header
      config.headers['X-Custom-Header'] = 'my-value';
      return config;
    },
  },
  response: {
    onFulfilled: (response) => {
      // Log response time
      console.log('Response time:', response.duration);
      return response;
    },
  },
};

const apiWithCustomInterceptors = new ApiClientWithCustomInterceptors(
  authService,
  { baseURL: 'https://api.com' },
  customInterceptors
);


// ============================================
// 8. SERVICE LAYER WITH INJECTION
// ============================================

// Service layer sử dụng injected API client
class UserService {
  constructor(apiClient) {
    this.api = apiClient; // Inject API client
  }

  async getProfile() {
    return this.api.get('/user/profile');
  }

  async updateProfile(data) {
    return this.api.put('/user/profile', data);
  }

  async deleteAccount() {
    return this.api.delete('/user/account');
  }
}

// Sử dụng
const userService = new UserService(apiClient);

// Hoặc inject custom client
const testUserService = new UserService(testApiClient);


// ============================================
// 9. REPOSITORY PATTERN WITH DI
// ============================================

class Repository {
  constructor(apiClient, endpoint) {
    this.api = apiClient;
    this.endpoint = endpoint;
  }

  async findAll() {
    return this.api.get(this.endpoint);
  }

  async findById(id) {
    return this.api.get(`${this.endpoint}/${id}`);
  }

  async create(data) {
    return this.api.post(this.endpoint, data);
  }

  async update(id, data) {
    return this.api.put(`${this.endpoint}/${id}`, data);
  }

  async delete(id) {
    return this.api.delete(`${this.endpoint}/${id}`);
  }
}

// Sử dụng
const userRepository = new Repository(apiClient, '/users');
const postRepository = new Repository(apiClient, '/posts');

// Test với mock
const testUserRepository = new Repository(testApiClient, '/users');


// ============================================
// EXPORT EXAMPLES
// ============================================

export {
  getUserProfile,
  testWithMock,
  mainApiClient,
  analyticsApiClient,
  publicApiClient,
  CustomAuthService,
  useApiClient,
  MyComponent,
  UserService,
  Repository,
  userRepository,
  postRepository,
};
