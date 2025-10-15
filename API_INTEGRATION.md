# 🔥 Smoking Cessation Platform - Authentication & API Integration

## 📋 Tổng Quan

Hệ thống authentication đã được tích hợp hoàn chỉnh với:
- ✅ AWS Cognito User Pool
- ✅ JWT Token Management
- ✅ Auto Token Refresh
- ✅ API Client với Axios Interceptors
- ✅ React Context cho Auth State
- ✅ Toast Notifications
- ✅ Form Validation với Zod

---

## 🏗️ Kiến Trúc Hệ Thống

```
┌─────────────────────────────────────────────────────────┐
│                    React Application                     │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │ AuthProvider │  │ ToastProvider│  │  Components  │  │
│  └──────┬───────┘  └──────────────┘  └──────┬───────┘  │
│         │                                     │          │
│         │         ┌──────────────┐           │          │
│         └────────►│  useAuth()   │◄──────────┘          │
│                   └──────┬───────┘                      │
└──────────────────────────┼──────────────────────────────┘
                           │
                  ┌────────▼─────────┐
                  │  auth-service.ts │
                  │  (Cognito SDK)   │
                  └────────┬─────────┘
                           │
              ┌────────────▼──────────────┐
              │   AWS Cognito User Pool   │
              │  (Authentication Server)  │
              └───────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│                    API Communication                     │
│  ┌──────────────┐         ┌──────────────┐             │
│  │ Components   │────────►│ api-client.ts│             │
│  └──────────────┘         └──────┬───────┘              │
│                                   │                      │
│                    ┌──────────────▼──────────────┐      │
│                    │ Axios Interceptors:         │      │
│                    │ - Add JWT Token to Header   │      │
│                    │ - Auto Refresh on 401       │      │
│                    │ - Error Normalization       │      │
│                    └──────────────┬──────────────┘      │
│                                   │                     │
│                         ┌─────────▼─────────┐           │
│                         │  Backend API      │           │
│                         │  (Your Server)    │           │
│                         └───────────────────┘           │
└─────────────────────────────────────────────────────────┘
```

---

## 📁 Cấu Trúc File

```
src/
├── components/
│   ├── layout/
│   │   ├── AuthModal.jsx        # UI đăng ký/đăng nhập với slide animation
│   │   └── Header.jsx           # Navigation bar
│   └── ui/
│       ├── ToastProvider.jsx    # Toast notification system
│       └── index.jsx
│
├── contexts/
│   └── AuthContext.tsx          # Auth state & methods (login, register, logout)
│
├── hooks/
│   ├── useAuth.js               # Hook tiêu thụ AuthContext
│   └── useToast.js              # Hook hiển thị toast messages
│
├── service/
│   ├── auth-service.ts          # Cognito API wrapper (signUp, signIn, verify...)
│   ├── api-client.ts            # Axios instance với interceptors
│   └── api-examples.js          # Example usage patterns
│
├── config/
│   └── cognito.config.ts        # Cognito configuration từ .env
│
├── vite-env.d.ts                # TypeScript env definitions
├── App.jsx                      # Wrap với AuthProvider & ToastProvider
└── main.jsx

Root:
├── .env.example                 # Template environment variables
├── .env.local                   # Actual secrets (git-ignored)
├── COGNITO_SETUP.md            # Hướng dẫn setup AWS Cognito
└── API_INTEGRATION.md          # (file này)
```

---

## 🔐 Flow Đăng Ký & Đăng Nhập

### 1. Đăng Ký (Register)

```javascript
// User clicks "Đăng Ký" trong AuthModal

// Step 1: Điền email & password
AuthModal → validateStep() → register({
  email: "user@example.com",
  password: "Test@123",
  fullName: "Nguyễn Văn A",
  phone: "0901234567",
  dateOfBirth: "1990-01-01",
  gender: "male"
})

↓

// auth-service.ts
authService.signUp(params)
  → CognitoUserPool.signUp()
  → AWS Cognito: Tạo user (status: UNCONFIRMED)
  → Send OTP email

↓

// Step 2: User nhập OTP từ email
AuthModal → Step 3 → confirmSignUp(email, otp)

↓

// auth-service.ts
authService.confirmSignUp(email, code)
  → cognitoUser.confirmRegistration()
  → AWS Cognito: Verify email (status: CONFIRMED)

↓

// Auto login after verify
authService.signIn(email, password)
  → Lưu tokens vào localStorage
  → Update AuthContext state
  → Toast success
  → Close modal
```

### 2. Đăng Nhập (Login)

```javascript
// User clicks "Đăng Nhập"

AuthModal → validateStep() → login(email, password)

↓

// auth-service.ts
authService.signIn(email, password)
  → cognitoUser.authenticateUser()
  → AWS Cognito: Verify credentials
  → Return: { idToken, accessToken, refreshToken }
  → Save to localStorage

↓

// AuthContext
setUser({
  email: attributes.email,
  name: attributes.name,
  ...otherAttributes
})

↓

Toast.success("Đăng nhập thành công! 🎉")
Modal close
```

---

## 🔌 Sử Dụng API Client

### Setup Environment Variables

```bash
# .env.local
VITE_COGNITO_USER_POOL_ID=ap-southeast-1_hzot4OSdv
VITE_COGNITO_CLIENT_ID=xxxxxxxxxxxxxxxxxxxxx
VITE_COGNITO_REGION=ap-southeast-1
VITE_API_BASE_URL=https://api.yourdomain.com
VITE_DEBUG_MODE=true
```

### Example 1: GET Request

```javascript
import { api, endpoints } from '../service/api-client';

async function fetchUserProfile() {
  try {
    // Token tự động được thêm vào header
    const profile = await api.get(endpoints.user.profile);
    console.log(profile);
  } catch (error) {
    console.error(error.message);
  }
}
```

### Example 2: POST Request

```javascript
async function createPost(title, content) {
  try {
    const newPost = await api.post(endpoints.community.createPost, {
      title,
      content,
      timestamp: new Date().toISOString()
    });
    return newPost;
  } catch (error) {
    toast.error(error.message);
  }
}
```

### Example 3: Trong React Component

```javascript
import { useEffect, useState } from 'react';
import { api, endpoints } from '../service/api-client';
import { useAuth } from '../contexts/AuthContext';

function ProfilePage() {
  const { user, isAuthenticated } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      loadProfile();
    }
  }, [isAuthenticated]);

  const loadProfile = async () => {
    try {
      setLoading(true);
      const data = await api.get(endpoints.user.profile);
      setProfile(data);
    } catch (error) {
      console.error('Failed to load profile:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      {loading && <p>Loading...</p>}
      {profile && <h1>Hello, {profile.name}!</h1>}
    </div>
  );
}
```

---

## 🔄 Token Management

### Auto Token Injection

```javascript
// api-client.ts (Request Interceptor)

apiClient.interceptors.request.use((config) => {
  const token = authService.getIdToken();
  
  if (token && !authService.isTokenExpired()) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  
  return config;
});
```

### Auto Token Refresh

```javascript
// api-client.ts (Response Interceptor)

apiClient.interceptors.response.use(
  response => response,
  async (error) => {
    // Nếu 401 Unauthorized
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      
      try {
        // Thử refresh token
        const newTokens = await authService.refreshSession();
        
        // Retry request với token mới
        originalRequest.headers.Authorization = `Bearer ${newTokens.idToken}`;
        return apiClient(originalRequest);
      } catch (refreshError) {
        // Nếu refresh fail → logout
        authService.signOut();
        window.location.href = '/';
      }
    }
    
    return Promise.reject(error);
  }
);
```

---

## 🎯 API Endpoints

Đã define sẵn trong `api-client.ts`:

```javascript
export const endpoints = {
  // User endpoints
  user: {
    profile: '/user/profile',
    updateProfile: '/user/profile',
    preferences: '/user/preferences',
  },
  
  // Progress tracking
  progress: {
    list: '/progress',
    create: '/progress',
    update: (id) => `/progress/${id}`,
    delete: (id) => `/progress/${id}`,
    stats: '/progress/stats',
  },
  
  // Community
  community: {
    posts: '/community/posts',
    createPost: '/community/posts',
    comments: (postId) => `/community/posts/${postId}/comments`,
  },
  
  // AI Coach
  coach: {
    chat: '/coach/chat',
    suggestions: '/coach/suggestions',
    motivationalQuote: '/coach/quote',
  },
};
```

### Thêm Endpoint Mới

```javascript
// api-client.ts
export const endpoints = {
  // ... existing endpoints
  
  // Thêm mới
  notifications: {
    list: '/notifications',
    markRead: (id) => `/notifications/${id}/read`,
    preferences: '/notifications/preferences',
  },
};
```

---

## 🧪 Testing Authentication

### 1. Manual Test Flow

```bash
npm run dev
```

1. Mở http://localhost:5173
2. Click "Đăng Ký"
3. Điền thông tin:
   - Email: test@example.com
   - Password: Test@123456
   - Họ tên: Test User
4. Check email → Nhập OTP
5. Verify thành công → Auto login
6. Mở DevTools Console → Xem token logs

### 2. Programmatic Test

```javascript
// test-auth.js
import authService from './src/service/auth-service';

async function testAuth() {
  try {
    // 1. Sign up
    await authService.signUp({
      email: 'test@example.com',
      password: 'Test@123456',
      fullName: 'Test User',
    });
    console.log('✅ Sign up success');

    // 2. Verify (cần OTP từ email)
    const otp = prompt('Enter OTP from email:');
    await authService.confirmSignUp('test@example.com', otp);
    console.log('✅ Verification success');

    // 3. Sign in
    const tokens = await authService.signIn('test@example.com', 'Test@123456');
    console.log('✅ Sign in success:', tokens);

    // 4. Get profile
    const attributes = await authService.getUserAttributes();
    console.log('✅ User attributes:', attributes);

    // 5. Sign out
    authService.signOut();
    console.log('✅ Sign out success');
  } catch (error) {
    console.error('❌ Test failed:', error);
  }
}

testAuth();
```

---

## 🐛 Troubleshooting

### Lỗi thường gặp:

#### 1. "Cannot find module 'amazon-cognito-identity-js'"
```bash
npm install amazon-cognito-identity-js axios
```

#### 2. "Missing Cognito configuration"
- Kiểm tra file `.env.local` tồn tại
- Restart dev server: `Ctrl+C` → `npm run dev`

#### 3. "Email không hợp lệ"
- Dùng email thật (để nhận OTP)
- Format: `name@domain.com`

#### 4. "Password không đủ mạnh"
Mật khẩu phải có:
- Ít nhất 8 ký tự
- Chữ hoa (A-Z)
- Chữ thường (a-z)
- Số (0-9)
- Ký tự đặc biệt (@, #, $, etc.)

Ví dụ hợp lệ: `Test@123456`

#### 5. "401 Unauthorized" khi call API
- Token chưa được lưu (chưa login)
- Token hết hạn (API client sẽ tự refresh)
- Backend chưa verify token đúng

#### 6. "User already exists"
- Email đã đăng ký trước đó
- Dùng email khác hoặc login luôn

---

## 📚 Tài Liệu Tham Khảo

- [AWS Cognito Docs](https://docs.aws.amazon.com/cognito/)
- [Axios Docs](https://axios-http.com/docs/intro)
- [React Context API](https://react.dev/reference/react/useContext)
- [Zod Validation](https://zod.dev/)

---

## 🚀 Next Steps

### Backend Integration
1. Setup API server (Node.js / Python / Go)
2. Verify JWT token từ Cognito
3. Implement protected routes
4. Database models cho user data

### Features
- [ ] Remember me (persistent login)
- [ ] Social login (Google, Facebook)
- [ ] Profile picture upload
- [ ] Email preferences
- [ ] Password change flow
- [ ] Account deletion

### Security
- [ ] Rate limiting
- [ ] CSRF protection
- [ ] XSS prevention
- [ ] Audit logs

---

**Lưu ý:** Đừng commit file `.env.local` vào Git! Chỉ commit `.env.example`.
