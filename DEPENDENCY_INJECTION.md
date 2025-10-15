# 🎯 Dependency Injection Guide

## Tổng quan

**Dependency Injection (DI)** là một design pattern quan trọng giúp code dễ test, maintain và scale.

## 🔍 Nơi đang sử dụng DI trong dự án

### 1. **api-client.js** - Request Interceptor

```javascript
// api-client.js (Line 2, 19)
import authService from './auth-service'; // ← Hard-coded dependency

apiClient.interceptors.request.use((config) => {
  const token = authService.getIdToken(); // ← Tight coupling
  // ...
});
```

**Vấn đề**: 
- ❌ Hard-coded dependency
- ❌ Khó test (không thể mock authService)
- ❌ Không linh hoạt (phải dùng authService này)

### 2. **api-client-di.js** - Improved Version (Mới tạo ✅)

```javascript
// Inject authService qua constructor
class ApiClientFactory {
  constructor(authService, config = {}) {
    this.authService = authService; // ← Injected dependency
  }
  
  handleRequest(config) {
    const token = this.authService.getIdToken(); // ← Dùng injected service
    // ...
  }
}

// Factory function
export function createApiClient(authService, config) {
  return new ApiClientFactory(authService, config);
}
```

**Lợi ích**:
- ✅ Loose coupling
- ✅ Dễ test (inject mock authService)
- ✅ Linh hoạt (dùng bất kỳ authService nào)

## 📦 Files đã tạo

### 1. `api-client-di.js`
API Client với proper Dependency Injection:
- Constructor injection cho authService
- Có thể tạo nhiều instances với auth khác nhau
- Dễ test với mock services

### 2. `api-client-di-examples.js`
9 examples về cách sử dụng DI:
1. Basic usage
2. Testing với mock
3. Multiple instances
4. Custom auth service
5. React hooks
6. Unit testing
7. Custom interceptors
8. Service layer
9. Repository pattern

## 🎯 Các loại Dependency Injection

### 1️⃣ Constructor Injection (Recommended)

```javascript
class ApiClient {
  constructor(authService) {
    this.authService = authService; // Inject qua constructor
  }
  
  makeRequest() {
    const token = this.authService.getToken();
  }
}

// Usage
const apiClient = new ApiClient(authService);
```

**Ưu điểm**:
- ✅ Dependencies rõ ràng
- ✅ Bắt buộc phải provide
- ✅ Immutable sau khi khởi tạo

### 2️⃣ Method Injection

```javascript
class ApiClient {
  makeRequest(authService) { // Inject qua parameter
    const token = authService.getToken();
  }
}

// Usage
const apiClient = new ApiClient();
apiClient.makeRequest(authService);
```

**Ưu điểm**:
- ✅ Linh hoạt (mỗi lần gọi có thể khác)
- ✅ Không cần store dependency

### 3️⃣ Property Injection

```javascript
class ApiClient {
  setAuthService(authService) { // Inject qua setter
    this.authService = authService;
  }
  
  makeRequest() {
    const token = this.authService.getToken();
  }
}

// Usage
const apiClient = new ApiClient();
apiClient.setAuthService(authService);
```

**Ưu điểm**:
- ✅ Optional dependencies
- ✅ Có thể thay đổi runtime

### 4️⃣ Function Injection (Factory Pattern)

```javascript
function createApiClient(authService) { // Factory function
  return {
    makeRequest() {
      const token = authService.getToken();
    }
  };
}

// Usage
const apiClient = createApiClient(authService);
```

**Ưu điểm**:
- ✅ Simple và functional
- ✅ Closure để access dependencies

## 🧪 Testing với DI

### Before (Without DI)

```javascript
// Hard to test - authService is hard-coded
import apiClient from './api-client';

test('should make request', async () => {
  // ❌ Không thể mock authService
  // ❌ Phải test với real authService
  await apiClient.get('/users');
});
```

### After (With DI)

```javascript
// Easy to test - inject mock
import { createApiClient } from './api-client-di';

test('should make request with mock auth', async () => {
  // ✅ Mock authService
  const mockAuth = {
    getIdToken: jest.fn(() => 'mock-token'),
    isTokenExpired: jest.fn(() => false),
  };
  
  // ✅ Inject mock
  const apiClient = createApiClient(mockAuth);
  
  await apiClient.get('/users');
  
  // ✅ Verify mock được gọi
  expect(mockAuth.getIdToken).toHaveBeenCalled();
});
```

## 🔄 Migration từ old code sang DI

### Step 1: Identify Dependencies

```javascript
// Old code
import authService from './auth-service'; // ← Dependency
import loggerService from './logger-service'; // ← Dependency

class ApiClient {
  makeRequest() {
    const token = authService.getToken(); // ← Tight coupling
    loggerService.log('Request made'); // ← Tight coupling
  }
}
```

### Step 2: Extract to Constructor

```javascript
// New code with DI
class ApiClient {
  constructor(authService, loggerService) { // ← Inject dependencies
    this.authService = authService;
    this.loggerService = loggerService;
  }
  
  makeRequest() {
    const token = this.authService.getToken();
    this.loggerService.log('Request made');
  }
}
```

### Step 3: Create Factory

```javascript
// Factory function cho convenience
export function createApiClient(authService, loggerService) {
  return new ApiClient(authService, loggerService);
}

// Default instance cho backward compatibility
import authService from './auth-service';
import loggerService from './logger-service';

export default createApiClient(authService, loggerService);
```

### Step 4: Update Usage

```javascript
// Old usage (still works với default instance)
import apiClient from './api-client';
apiClient.makeRequest();

// New usage (với DI)
import { createApiClient } from './api-client';
const customApiClient = createApiClient(customAuth, customLogger);
customApiClient.makeRequest();
```

## 🏗️ Best Practices

### 1. **Prefer Constructor Injection**
```javascript
// ✅ Good
class Service {
  constructor(dependency) {
    this.dependency = dependency;
  }
}

// ❌ Bad
class Service {
  dependency = new SomeDependency(); // Hard-coded
}
```

### 2. **Use Interfaces/Types**
```javascript
// ✅ Good - Document expected interface
/**
 * @param {Object} authService
 * @param {Function} authService.getToken
 * @param {Function} authService.isExpired
 */
class ApiClient {
  constructor(authService) {
    this.authService = authService;
  }
}
```

### 3. **Provide Default Instances**
```javascript
// ✅ Good - Factory + default
export function createApiClient(authService) {
  return new ApiClient(authService);
}

// Default instance cho convenience
import defaultAuthService from './auth-service';
export default createApiClient(defaultAuthService);
```

### 4. **Inject at Highest Level**
```javascript
// ✅ Good - Inject ở App level
function App() {
  const authService = useAuthService();
  const apiClient = createApiClient(authService);
  
  return (
    <ApiClientContext.Provider value={apiClient}>
      <MyApp />
    </ApiClientContext.Provider>
  );
}
```

## 📊 DI Containers (Advanced)

Cho projects lớn, có thể dùng DI Container:

```javascript
// di-container.js
class DIContainer {
  constructor() {
    this.services = new Map();
  }

  register(name, factory) {
    this.services.set(name, factory);
  }

  resolve(name) {
    const factory = this.services.get(name);
    if (!factory) throw new Error(`Service ${name} not found`);
    return factory(this); // Pass container để resolve dependencies
  }
}

// Usage
const container = new DIContainer();

// Register services
container.register('authService', () => new AuthService());
container.register('apiClient', (c) => 
  createApiClient(c.resolve('authService'))
);
container.register('userService', (c) =>
  new UserService(c.resolve('apiClient'))
);

// Resolve services
const userService = container.resolve('userService');
```

## 🎓 When to Use DI

### ✅ Use DI When:
- Service có external dependencies (API, DB, Auth)
- Cần test với mocks
- Muốn swap implementations
- Multiple instances với configs khác nhau
- Muốn loose coupling

### ❌ Don't Use DI When:
- Pure functions (no dependencies)
- Simple utilities (Math, String helpers)
- Constants và configs
- Over-engineering simple code

## 📝 Summary

### Trong dự án này:

1. **`api-client.js`** - Đang dùng hard-coded import (cần cải thiện)
2. **`api-client-di.js`** - Version mới với proper DI ✅
3. **`api-client-di-examples.js`** - 9 examples về DI patterns ✅

### Next Steps:

1. ✅ Review `api-client-di.js`
2. ✅ Chọn examples phù hợp
3. ✅ Migrate code cũ sang DI pattern
4. ✅ Write tests với mocks
5. ✅ Update documentation

---

**Created**: October 15, 2025  
**Pattern**: Dependency Injection  
**Files**: api-client-di.js, api-client-di-examples.js
