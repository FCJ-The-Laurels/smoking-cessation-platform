# 🌐 API Configuration Guide

## 📁 File Structure

```
src/config/
├── api.config.ts          ← Tất cả API endpoints
├── cognito.config.ts      ← Cognito configuration (đã có)
└── README_API.md          ← File này
```

---

## 🚀 Usage Examples

### 1️⃣ **Import API Endpoints**

```typescript
// Import toàn bộ config
import API from '@/config/api.config';

// Hoặc import riêng lẻ
import { VIETNAM_ADDRESS_API, BACKEND_API, COGNITO_API } from '@/config/api.config';
```

---

### 2️⃣ **Vietnam Address API**

```typescript
import { VIETNAM_ADDRESS_API } from '@/config/api.config';

// Lấy danh sách tỉnh/thành phố
const provinces = await fetch(VIETNAM_ADDRESS_API.provinces);

// Lấy quận/huyện theo mã tỉnh
const districts = await fetch(VIETNAM_ADDRESS_API.districts('01')); // Hà Nội

// Lấy phường/xã theo mã quận
const wards = await fetch(VIETNAM_ADDRESS_API.wards('001')); // Quận Ba Đình
```

**Ví dụ trong hook:**

```typescript
// src/hooks/useVietnamAddress.js
import { VIETNAM_ADDRESS_API } from '@/config/api.config';

export const useVietnamAddress = () => {
  const fetchProvinces = async () => {
    const response = await fetch(VIETNAM_ADDRESS_API.provinces);
    const data = await response.json();
    return data;
  };
  
  const fetchDistricts = async (provinceCode) => {
    const response = await fetch(VIETNAM_ADDRESS_API.districts(provinceCode));
    const data = await response.json();
    return data.districts;
  };
  
  // ...
};
```

---

### 3️⃣ **AWS Cognito API**

```typescript
import { COGNITO_API } from '@/config/api.config';

// Sử dụng trong auth-service.ts
const poolData = {
  UserPoolId: COGNITO_API.userPoolId,
  ClientId: COGNITO_API.clientId,
};
```

**Cognito được xử lý tự động bởi `amazon-cognito-identity-js` SDK.**

---

### 4️⃣ **Backend API (Khi có backend)**

```typescript
import { BACKEND_API, API_HEADERS } from '@/config/api.config';

// Get user profile
const getProfile = async (token: string) => {
  const response = await fetch(BACKEND_API.user.profile, {
    headers: API_HEADERS.withAuth(token),
  });
  return response.json();
};

// Update profile
const updateProfile = async (token: string, data: any) => {
  const response = await fetch(BACKEND_API.user.updateProfile, {
    method: 'PUT',
    headers: API_HEADERS.withAuth(token),
    body: JSON.stringify(data),
  });
  return response.json();
};

// Log craving
const logCraving = async (token: string, cravingData: any) => {
  const response = await fetch(BACKEND_API.tracking.logCraving, {
    method: 'POST',
    headers: API_HEADERS.withAuth(token),
    body: JSON.stringify(cravingData),
  });
  return response.json();
};
```

---

### 5️⃣ **Error Handling**

```typescript
import { API_STATUS, API_ERROR_MESSAGES } from '@/config/api.config';

const fetchData = async () => {
  try {
    const response = await fetch(API.BACKEND.user.profile);
    
    if (response.status === API_STATUS.UNAUTHORIZED) {
      throw new Error(API_ERROR_MESSAGES.UNAUTHORIZED);
    }
    
    if (!response.ok) {
      throw new Error(API_ERROR_MESSAGES.SERVER_ERROR);
    }
    
    return await response.json();
  } catch (error) {
    if (error instanceof TypeError) {
      // Network error
      throw new Error(API_ERROR_MESSAGES.NETWORK_ERROR);
    }
    throw error;
  }
};
```

---

## 📋 **Available Endpoints**

### **1. Vietnam Address API** (✅ Đang dùng)
- `VIETNAM_ADDRESS_API.provinces` - Lấy 63 tỉnh/thành
- `VIETNAM_ADDRESS_API.districts(code)` - Lấy quận/huyện
- `VIETNAM_ADDRESS_API.wards(code)` - Lấy phường/xã

### **2. AWS Cognito API** (✅ Đang dùng)
- `COGNITO_API.userPoolId` - User Pool ID
- `COGNITO_API.clientId` - App Client ID
- `COGNITO_API.region` - AWS Region

### **3. Backend API** (🚧 Chưa deploy)

#### **Auth Endpoints:**
- `BACKEND_API.auth.register`
- `BACKEND_API.auth.login`
- `BACKEND_API.auth.logout`
- `BACKEND_API.auth.refreshToken`

#### **User Endpoints:**
- `BACKEND_API.user.profile`
- `BACKEND_API.user.updateProfile`
- `BACKEND_API.user.changePassword`
- `BACKEND_API.user.stats`

#### **Tracking Endpoints:**
- `BACKEND_API.tracking.dailyLog`
- `BACKEND_API.tracking.cravings`
- `BACKEND_API.tracking.quitAttempts`

#### **Health Endpoints:**
- `BACKEND_API.health.metrics`
- `BACKEND_API.health.improvements`
- `BACKEND_API.health.milestones`

#### **Community Endpoints:**
- `BACKEND_API.community.posts`
- `BACKEND_API.community.comments(postId)`
- `BACKEND_API.community.likePost(postId)`

#### **Resources Endpoints:**
- `BACKEND_API.resources.articles`
- `BACKEND_API.resources.tips`
- `BACKEND_API.resources.videos`

---

## 🔧 **Configuration**

### **Environment Variables (.env)**

```env
# AWS Cognito
VITE_COGNITO_USER_POOL_ID=ap-southeast-1_xxxxxxxxx
VITE_COGNITO_CLIENT_ID=xxxxxxxxxxxxxxxxxxxxxxxxxx
VITE_COGNITO_REGION=ap-southeast-1

# Backend API (khi deploy)
VITE_API_BASE_URL=https://api.yourdomain.com/api

# Debug mode
VITE_DEBUG_MODE=true
```

### **Validation**

File config tự động validate khi chạy dev mode:

```typescript
import { validateAPIConfig } from '@/config/api.config';

// Kiểm tra config hợp lệ
const isValid = validateAPIConfig();
```

---

## 📚 **TypeScript Support**

File config có TypeScript types đầy đủ:

```typescript
// ✅ Auto-complete
API.BACKEND.user.profile
API.VIETNAM_ADDRESS.provinces
API.COGNITO.userPoolId

// ✅ Type-safe functions
VIETNAM_ADDRESS_API.districts('01') // string parameter required
BACKEND_API.tracking.getDailyLog('2024-01-15') // date string required
```

---

## 🎯 **Best Practices**

### ✅ **DO:**
- Import từ `api.config.ts` thay vì hardcode URLs
- Sử dụng `API_HEADERS.withAuth(token)` cho authenticated requests
- Sử dụng `API_STATUS` constants để check response status
- Sử dụng `API_ERROR_MESSAGES` để hiển thị lỗi cho user

### ❌ **DON'T:**
- Hardcode API URLs trong components
- Hardcode status codes (dùng `API_STATUS` thay vì `200`, `401`)
- Skip validation errors trong production

---

## 🔄 **Migration Guide**

### **Cập nhật code hiện tại:**

**Before:**
```typescript
const response = await fetch('https://provinces.open-api.vn/api/p/');
```

**After:**
```typescript
import { VIETNAM_ADDRESS_API } from '@/config/api.config';
const response = await fetch(VIETNAM_ADDRESS_API.provinces);
```

---

## 📝 **TODO List**

- [ ] Deploy backend API
- [ ] Cập nhật `VITE_API_BASE_URL` trong .env
- [ ] Implement axios interceptors cho token refresh
- [ ] Add request/response logging
- [ ] Add API rate limiting handling
- [ ] Add retry logic cho failed requests
- [ ] Setup API mocking cho testing

---

## 🐛 **Troubleshooting**

### **Lỗi: Missing environment variables**
```bash
⚠️ API Configuration Errors:
Missing VITE_COGNITO_USER_POOL_ID
```

**Giải pháp:** Kiểm tra file `.env` và đảm bảo có đầy đủ variables.

### **Lỗi: CORS error**
```bash
Access to fetch at '...' has been blocked by CORS policy
```

**Giải pháp:** 
- Backend cần enable CORS
- Check `Access-Control-Allow-Origin` header

### **Lỗi: 401 Unauthorized**
```bash
Unauthorized: Token expired
```

**Giải pháp:** 
- Implement token refresh logic
- Redirect user to login page

---

## 📞 **Support**

Nếu cần thêm endpoints hoặc có câu hỏi, liên hệ team hoặc tạo issue trên GitHub.

---

**Last updated:** October 14, 2025  
**Version:** 1.0.0
