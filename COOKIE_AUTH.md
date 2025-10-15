# 🍪 Cookie-Based Authentication

## Tổng quan

File `auth-service.js` đã được cập nhật để lưu JWT tokens vào **cookies** thay vì localStorage, giúp tăng cường bảo mật cho ứng dụng.

## Tại sao dùng Cookie thay vì localStorage?

### ✅ Ưu điểm của Cookie:
- **Bảo mật hơn**: Có thể set `HttpOnly` flag để tránh XSS attacks
- **SameSite protection**: Bảo vệ khỏi CSRF attacks
- **Tự động hết hạn**: Cookie tự động xóa khi hết hạn
- **Secure flag**: Chỉ gửi qua HTTPS trong production

### ⚠️ So với localStorage:
- localStorage dễ bị tấn công XSS
- localStorage không có built-in expiry
- localStorage không tự động gửi với request

## Cấu hình Cookie

### Cookie Options hiện tại:

```javascript
{
  expires: '1 hour',           // Token hết hạn sau 1 giờ
  path: '/',                   // Available cho toàn bộ site
  SameSite: 'Strict',          // Chặn CSRF attacks
  // Secure: true              // Bật khi deploy lên HTTPS
}
```

### Thời gian lưu trữ:

- **idToken**: 1 giờ
- **accessToken**: 1 giờ  
- **refreshToken**: 24 giờ (để refresh khi token hết hạn)
- **tokenExpiry**: 1 giờ

## Cách sử dụng

### 1. Đăng nhập (tự động lưu vào cookie)

```javascript
import authService from './service/auth-service';

try {
  const tokens = await authService.signIn(email, password);
  // Tokens đã được tự động lưu vào cookie
  console.log('Đăng nhập thành công!');
} catch (error) {
  console.error(error.message);
}
```

### 2. Lấy token từ cookie

```javascript
const idToken = authService.getIdToken();
const accessToken = authService.getAccessToken();

if (authService.isAuthenticated()) {
  console.log('User đã đăng nhập');
}
```

### 3. Đăng xuất (tự động xóa cookie)

```javascript
authService.signOut();
// Tất cả cookies đã được xóa
```

## Cookie Helper Functions

### CookieHelper.setCookie()
```javascript
CookieHelper.setCookie(name, value, hours);
// Lưu cookie với tên, giá trị và thời gian hết hạn
```

### CookieHelper.getCookie()
```javascript
const value = CookieHelper.getCookie(name);
// Lấy giá trị cookie theo tên
```

### CookieHelper.deleteCookie()
```javascript
CookieHelper.deleteCookie(name);
// Xóa cookie theo tên
```

### CookieHelper.hasCookie()
```javascript
if (CookieHelper.hasCookie('idToken')) {
  console.log('Token exists');
}
```

## Bật Secure Flag trong Production

Khi deploy lên production với HTTPS, uncomment dòng này:

```javascript
// Trong CookieHelper.setCookie()
const cookieOptions = [
  `${name}=${encodeURIComponent(value)}`,
  `expires=${expires.toUTCString()}`,
  'path=/',
  'SameSite=Strict',
  'Secure', // ✅ Bật dòng này trong production
];
```

## Bật HttpOnly (Backend Required)

Để bảo mật tối đa, nên set cookie từ backend với HttpOnly flag:

```javascript
// Backend (Node.js/Express example)
res.cookie('idToken', token, {
  httpOnly: true,    // Không thể truy cập từ JavaScript
  secure: true,      // Chỉ gửi qua HTTPS
  sameSite: 'strict',
  maxAge: 3600000    // 1 hour
});
```

**Lưu ý**: Khi dùng HttpOnly, frontend không thể đọc cookie bằng `document.cookie`. Bạn cần:
- Backend set cookie khi login
- Frontend chỉ cần gọi API, cookie tự động được gửi kèm

## Debug Mode

Bật debug để xem logs:

```env
# .env
VITE_DEBUG_MODE=true
```

Khi debug mode bật, bạn sẽ thấy:
```
🍪 Tokens đã được lưu vào cookie
🍪 Tokens đã được xóa khỏi cookie
```

## Migration từ localStorage

Nếu bạn đang có tokens cũ trong localStorage, chúng sẽ tự động bị bỏ qua. User cần đăng nhập lại để tokens được lưu vào cookie.

### Optional: Script migration

```javascript
// Chạy 1 lần để migrate
const oldToken = localStorage.getItem('idToken');
if (oldToken) {
  CookieHelper.setCookie('idToken', oldToken, 1);
  localStorage.clear();
}
```

## Testing

### Kiểm tra cookie trong DevTools:

1. Mở Chrome DevTools (F12)
2. Vào tab **Application** → **Cookies**
3. Kiểm tra các cookies: `idToken`, `accessToken`, `refreshToken`, `tokenExpiry`

### Kiểm tra trong Console:

```javascript
// Xem tất cả cookies
console.log(document.cookie);

// Test authentication
console.log(authService.isAuthenticated());
console.log(authService.getIdToken());
```

## Lưu ý quan trọng

⚠️ **Cookie size limit**: Cookie có giới hạn ~4KB. JWT tokens thường <1KB nên không vấn đề.

⚠️ **Cross-origin**: Nếu API và Frontend khác domain, cần config CORS:
```javascript
// Backend
app.use(cors({
  origin: 'https://yourdomain.com',
  credentials: true  // Cho phép gửi cookies
}));
```

⚠️ **SameSite=Strict**: Ngăn cookie được gửi trong cross-site requests. Nếu cần linh hoạt hơn, dùng `SameSite=Lax`.

## Best Practices

✅ **Luôn dùng HTTPS** trong production  
✅ **Set Secure flag** khi dùng HTTPS  
✅ **Dùng short expiry time** cho tokens (1 giờ)  
✅ **Refresh tokens** tự động khi gần hết hạn  
✅ **Clear cookies** khi logout  
✅ **Validate tokens** ở backend mọi request  

---

**Cập nhật**: October 15, 2025  
**Version**: 2.0 - Cookie-based authentication
