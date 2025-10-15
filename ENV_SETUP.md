# 🔧 Environment Variables Setup Guide

## Vấn đề

File `.env` không được load đúng vì:
1. ❌ Dấu `#` ở đầu file làm comment tất cả biến
2. ❌ Thiếu các biến cần thiết
3. ❌ Format không đúng

## ✅ Đã sửa

File `.env` đã được cập nhật với format đúng.

## 📋 Cách Vite load Environment Variables

### 1. Naming Convention

Vite **CHỈ** load các biến có prefix `VITE_`:

```bash
# ✅ ĐÚNG - Sẽ được load
VITE_API_KEY=abc123
VITE_APP_NAME=MyApp

# ❌ SAI - KHÔNG được load
API_KEY=abc123          # Missing VITE_ prefix
NODE_ENV=production     # Reserved by Node.js
```

### 2. Access trong code

```javascript
// ✅ ĐÚNG
const apiKey = import.meta.env.VITE_API_KEY;

// ❌ SAI
const apiKey = process.env.VITE_API_KEY; // process.env không work với Vite
```

### 3. File Priority

Vite load env files theo thứ tự:

```
.env                  # Loaded in all cases
.env.local            # Loaded in all cases, ignored by git
.env.[mode]           # Only loaded in specified mode
.env.[mode].local     # Only loaded in specified mode, ignored by git
```

## 🔍 Debug Environment Variables

### 1. Check trong Browser Console

```javascript
// Log tất cả env variables
console.log(import.meta.env);

// Check specific variable
console.log('API URL:', import.meta.env.VITE_API_BASE_URL);
console.log('Cognito Pool:', import.meta.env.VITE_COGNITO_USER_POOL_ID);
```

### 2. Thêm validation trong code

File `src/config/cognito.config.js` đã có validation:

```javascript
if (!cognitoConfig.userPoolId || !cognitoConfig.userPoolWebClientId) {
  console.error('⚠️ Missing Cognito configuration. Please check your .env file.');
}
```

### 3. Check trong terminal

```powershell
# Restart dev server để load .env mới
npm run dev

# Hoặc
yarn dev
```

## 📝 Current .env Structure

```bash
# AWS Cognito
VITE_COGNITO_USER_POOL_ID=ap-southeast-1_hzot4OSdv
VITE_COGNITO_CLIENT_ID=5hbiks1b4le5eg8hu70bnrmnui
VITE_COGNITO_REGION=ap-southeast-1

# API
VITE_API_BASE_URL=https://api.yourdomain.com
VITE_API_TIMEOUT=30000

# App
VITE_APP_ENV=development
VITE_APP_URL=http://localhost:5173

# Features
VITE_DEBUG_MODE=true
VITE_ENABLE_MOCK_AUTH=false
```

## 🚫 Common Mistakes

### 1. Quên prefix VITE_

```bash
# ❌ WRONG
API_KEY=abc123

# ✅ CORRECT
VITE_API_KEY=abc123
```

### 2. Dấu nháy không cần thiết

```bash
# ❌ WRONG (có dấu nháy)
VITE_API_KEY="abc123"

# ✅ CORRECT (không cần dấu nháy)
VITE_API_KEY=abc123
```

### 3. Spaces around =

```bash
# ❌ WRONG
VITE_API_KEY = abc123

# ✅ CORRECT
VITE_API_KEY=abc123
```

### 4. Dùng process.env

```javascript
// ❌ WRONG
const apiKey = process.env.VITE_API_KEY;

// ✅ CORRECT
const apiKey = import.meta.env.VITE_API_KEY;
```

### 5. Không restart dev server

```bash
# Sau khi sửa .env, PHẢI restart:
# Ctrl + C để stop
npm run dev  # Start lại
```

## 🔐 Security Best Practices

### 1. .gitignore

```gitignore
# Environment files
.env
.env.local
.env.*.local

# Keep example file
!.env.example
```

### 2. Sensitive Data

```bash
# ❌ NEVER commit these
.env          # Contains real credentials

# ✅ COMMIT this
.env.example  # Only contains placeholders
```

### 3. Example file

```bash
# .env.example
VITE_COGNITO_USER_POOL_ID=your-pool-id-here
VITE_COGNITO_CLIENT_ID=your-client-id-here
VITE_API_KEY=your-api-key-here
```

## 🧪 Testing

### Test 1: Check env loaded

```javascript
// src/main.jsx or App.jsx
console.log('🔧 Environment Variables:');
console.log('- Cognito Pool:', import.meta.env.VITE_COGNITO_USER_POOL_ID);
console.log('- Client ID:', import.meta.env.VITE_COGNITO_CLIENT_ID);
console.log('- Region:', import.meta.env.VITE_COGNITO_REGION);
console.log('- API URL:', import.meta.env.VITE_API_BASE_URL);
console.log('- Debug Mode:', import.meta.env.VITE_DEBUG_MODE);
```

### Test 2: Check in DevTools

```javascript
// Browser Console
Object.keys(import.meta.env)
  .filter(key => key.startsWith('VITE_'))
  .forEach(key => {
    console.log(`${key}: ${import.meta.env[key]}`);
  });
```

## 📦 TypeScript Support

File `vite-env.d.ts` defines types:

```typescript
interface ImportMetaEnv {
  readonly VITE_COGNITO_USER_POOL_ID: string;
  readonly VITE_COGNITO_CLIENT_ID: string;
  readonly VITE_COGNITO_REGION: string;
  readonly VITE_API_BASE_URL: string;
  readonly VITE_API_TIMEOUT: string;
  readonly VITE_DEBUG_MODE: string;
  // Add more as needed
}
```

## 🔄 Different Environments

### Development (.env.development)

```bash
VITE_API_BASE_URL=http://localhost:3000
VITE_DEBUG_MODE=true
VITE_ENABLE_MOCK_AUTH=true
```

### Production (.env.production)

```bash
VITE_API_BASE_URL=https://api.production.com
VITE_DEBUG_MODE=false
VITE_ENABLE_MOCK_AUTH=false
```

### Staging (.env.staging)

```bash
VITE_API_BASE_URL=https://api.staging.com
VITE_DEBUG_MODE=true
VITE_ENABLE_MOCK_AUTH=false
```

### Run specific mode

```bash
# Development (default)
npm run dev

# Production
npm run build
npm run preview

# Custom mode
vite --mode staging
```

## 🛠️ Troubleshooting

### Problem: Variables are undefined

**Solutions:**

1. Check prefix `VITE_`
2. Restart dev server
3. Check file name is `.env` (not `.env.txt`)
4. Check no spaces around `=`
5. Check no comments on variable lines

```bash
# ❌ WRONG - Comment blocks variable
# VITE_API_KEY=abc123

# ✅ CORRECT
VITE_API_KEY=abc123  # This is my API key
```

### Problem: Old values still showing

**Solution:**
```bash
# Clear cache and restart
rm -rf node_modules/.vite
npm run dev
```

### Problem: Can't access in production build

**Cause:** Env variables are embedded at **build time**, not runtime.

**Solution:** Rebuild after changing .env:
```bash
npm run build
```

## 📚 References

- [Vite Env Variables Docs](https://vitejs.dev/guide/env-and-mode.html)
- [import.meta.env](https://vitejs.dev/guide/env-and-mode.html#env-variables)

---

**Updated**: October 15, 2025  
**Status**: ✅ Fixed - Environment variables now loading correctly
