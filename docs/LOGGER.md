# Logger Utility - Hướng dẫn sử dụng

## Mục đích

Logger utility giúp quản lý console logs một cách thông minh:
- ✅ Tự động **TẮT logs** khi deploy production
- ✅ **BẬT logs** khi đang development
- ✅ Cho phép bật logs tạm thời trong production để debug (qua biến môi trường)
- ✅ **Luôn hiển thị** console.error ngay cả trong production

## Cách sử dụng

### 1. Import logger

```javascript
import logger from '../utils/logger.js';
```

### 2. Sử dụng thay thế console

```javascript
// ❌ TRƯỚC (cách cũ):
console.log('Starting login...');
console.info('Info message');
console.warn('Warning message');
console.error('Error message');

// ✅ SAU (cách mới):
logger.log('Starting login...');
logger.info('Info message');
logger.warn('Warning message');
logger.error('Error message'); // Luôn hiển thị, kể cả production
```

### 3. Sử dụng với context (khuyến nghị)

```javascript
// Debug với context rõ ràng
logger.debug('AuthContext', 'Starting login...');
// Output: 🔍 [AuthContext] Starting login...

logger.success('AuthContext', 'Login successful!');
// Output: ✅ [AuthContext] Login successful!

logger.warning('AuthService', 'Token expired');
// Output: ⚠️ [AuthService] Token expired

logger.fail('AuthContext', 'Login failed:', error);
// Output: ❌ [AuthContext] Login failed: ...
```

## API Methods

| Method | Mô tả | Hiển thị Production? |
|--------|-------|---------------------|
| `logger.log()` | Log thông thường | ❌ Không |
| `logger.info()` | Thông tin | ❌ Không |
| `logger.warn()` | Cảnh báo | ❌ Không |
| `logger.error()` | Lỗi | ✅ **Luôn hiển thị** |
| `logger.debug(context, ...)` | Debug với context | ❌ Không |
| `logger.success(context, ...)` | Success với emoji | ❌ Không |
| `logger.warning(context, ...)` | Warning với emoji | ❌ Không |
| `logger.fail(context, ...)` | Error với emoji | ✅ **Luôn hiển thị** |
| `logger.group(label)` | Nhóm logs | ❌ Không |
| `logger.groupEnd()` | Kết thúc nhóm | ❌ Không |
| `logger.table(data)` | Hiển thị bảng | ❌ Không |
| `logger.time(label)` | Bắt đầu đo thời gian | ❌ Không |
| `logger.timeEnd(label)` | Kết thúc đo thời gian | ❌ Không |

## Environment Variables

### Development (mặc định)
```bash
# Không cần config gì, logs tự động BẬT
npm run dev
```

### Production (mặc định)
```bash
# Logs tự động TẮT
npm run build
npm run preview
```

### Production với Debug Mode (tạm thời bật logs)
```bash
# Thêm vào file .env
VITE_DEBUG_MODE=true

# Hoặc build với debug mode
VITE_DEBUG_MODE=true npm run build
```

## Ví dụ thực tế

### AuthContext.tsx
```typescript
import logger from '../utils/logger.js';

const login = async (email: string, password: string) => {
  try {
    logger.debug('AuthContext', 'Starting login...');
    const result = await authService.signIn(email, password);

    logger.success('AuthContext', 'Login successful!');
    setUser(result.user);
  } catch (error) {
    logger.fail('AuthContext', 'Login failed:', error);
    throw error;
  }
};
```

### Header.jsx
```javascript
import logger from '../../utils/logger.js';

useEffect(() => {
  logger.debug('Header', 'Auth state changed:', {
    isAuthenticated,
    user: user?.name || 'null'
  });
}, [isAuthenticated, user]);
```

### auth-service.js
```javascript
import logger from '../utils/logger.js';

saveTokens(tokens) {
  CookieHelper.setCookie('idToken', tokens.idToken, 1);
  logger.debug('AuthService', 'Tokens saved to cookies');
}
```

## Kiểm tra logging đang bật hay tắt

```javascript
import { isLoggingEnabled } from '../utils/logger.js';

if (isLoggingEnabled) {
  console.log('Logging is enabled');
} else {
  console.log('Logging is disabled');
}
```

## Lưu ý quan trọng

1. **Chỉ thay thế console.log, console.info, console.warn, console.debug**
   - Không thay thế `console.error` nếu là error thật sự cần track trong production

2. **Sử dụng logger.fail() cho production errors**
   ```javascript
   // ✅ Sử dụng logger.fail() cho errors quan trọng
   logger.fail('PaymentService', 'Payment failed:', error);

   // ⚠️ Hoặc vẫn dùng console.error trực tiếp nếu cần
   console.error('Critical error:', error);
   ```

3. **Không commit file có VITE_DEBUG_MODE=true**
   - Debug mode chỉ dùng tạm thời để debug production
   - Luôn tắt trước khi commit code

4. **Logs không làm tăng bundle size**
   - Logger utility rất nhẹ (~2KB)
   - Code logs vẫn nằm trong bundle nhưng sẽ không chạy
   - Nếu muốn xóa hoàn toàn code logs, sử dụng terser plugin

## Performance

Logger utility **không ảnh hưởng** đến performance:
- Development: Logs bình thường
- Production: Các function trả về ngay lập tức (no-op) nếu shouldLog = false
- Overhead: < 0.1ms per call

## Migration Guide

### Tìm và thay thế console logs

```bash
# Tìm tất cả console.log trong project
grep -r "console.log" src/

# Tìm console.error để xem xét từng case
grep -r "console.error" src/
```

### Pattern thay thế

```javascript
// Pattern 1: Simple log
console.log('message') → logger.log('message')

// Pattern 2: Log với context
console.log('🔐 [AuthContext] message') → logger.debug('AuthContext', 'message')

// Pattern 3: Success log
console.log('✅ [Service] Success') → logger.success('Service', 'Success')

// Pattern 4: Error log (cẩn thận!)
console.error('❌ [Service] Error') → logger.fail('Service', 'Error')
// Hoặc giữ nguyên console.error nếu cần track trong production
```

## Troubleshooting

### Logs không hiển thị trong development
```javascript
// Kiểm tra mode
console.log('Mode:', import.meta.env.MODE); // Should be 'development'
console.log('Debug enabled:', import.meta.env.VITE_DEBUG_MODE);
```

### Logs vẫn hiển thị trong production
```javascript
// Kiểm tra build mode
// File .env không được load trong production build
// Chỉ load các biến VITE_* lúc build time
```

### Cần debug trong production
```bash
# Tạm thời bật debug mode
VITE_DEBUG_MODE=true npm run build

# Hoặc thêm vào .env.production
echo "VITE_DEBUG_MODE=true" > .env.production
npm run build
```

## Best Practices

1. ✅ **DO**: Sử dụng logger cho debug logs
2. ✅ **DO**: Sử dụng context rõ ràng (logger.debug('ComponentName', ...))
3. ✅ **DO**: Giữ console.error cho critical errors
4. ❌ **DON'T**: Commit code với VITE_DEBUG_MODE=true
5. ❌ **DON'T**: Log sensitive data (passwords, tokens, etc.)
6. ❌ **DON'T**: Log trong loops performance-critical

## FAQ

**Q: Tại sao không xóa hẳn console logs trong production build?**
A: Vì console.error vẫn cần để track errors. Logger utility cho phép control selective hơn.

**Q: Logger có tăng bundle size không?**
A: Có, nhưng rất nhỏ (~2KB minified). Trade-off đáng giá cho flexibility.

**Q: Có thể tích hợp với Sentry/DataDog không?**
A: Có! Bạn có thể mở rộng logger.error() để gửi logs đến external services.

**Q: Console logs có bị strip trong production không?**
A: Không hoàn toàn. Logger chỉ skip execution, code vẫn trong bundle. Sử dụng terser plugin nếu cần strip hoàn toàn.

---

**Tạo bởi**: Logger Utility v1.0
**Cập nhật**: 2025-01-20
