# 🍪 Cookie Consent Implementation Guide

## Tổng quan

Hệ thống Cookie Consent đã được tích hợp vào ứng dụng để tuân thủ các quy định về quyền riêng tư như GDPR, CCPA, LGPD, và PDPA.

## Các thành phần

### 1. **CookieConsent.jsx** - Modal chính
Modal hiển thị khi user lần đầu truy cập website.

**Tính năng:**
- ✅ Hiển thị sau 1 giây khi load trang
- ✅ Không thể đóng bằng ESC hoặc click outside
- ✅ 3 nút hành động: "Chỉ cần thiết", "Tùy chỉnh", "Chấp nhận tất cả"
- ✅ Chi tiết 4 loại cookies với mô tả
- ✅ Link đến Privacy Policy và Cookie Policy

### 2. **CookieSettings.jsx** - Trang cài đặt
Trang để user quản lý cookie preferences sau khi đã đồng ý.

**Tính năng:**
- ✅ Hiển thị tất cả loại cookies với mô tả chi tiết
- ✅ Toggle bật/tắt cho từng loại
- ✅ Necessary cookies không thể tắt
- ✅ Nút "Lưu", "Chấp nhận tất cả", "Chỉ cần thiết"
- ✅ Auto reload sau khi lưu để apply changes

### 3. **cookieConsent.js** - Utility functions
Helper functions để làm việc với cookie consent.

**Functions:**
```javascript
- getCookieConsent()        // Lấy consent hiện tại
- hasGivenConsent()         // Kiểm tra đã consent chưa
- isCookieAllowed(category) // Kiểm tra 1 loại cookie được phép không
- clearCookieConsent()      // Xóa consent (reset)
- updateCookieConsent()     // Cập nhật consent
- onCookieConsentGiven()    // Lắng nghe event consent given
- initializeAnalytics()     // Khởi tạo Google Analytics
- initializeMarketing()     // Khởi tạo Marketing tools
```

## 4 loại Cookies

### 🔒 Necessary Cookies (Bắt buộc)
**Không thể tắt**
- Authentication tokens (idToken, accessToken, refreshToken)
- Session management
- Security features
- CSRF protection

### ⚙️ Functional Cookies
**Có thể tắt**
- Theme preferences (light/dark mode)
- Language selection
- User preferences
- UI settings

### 📊 Analytics Cookies
**Có thể tắt**
- Google Analytics (_ga, _gid, _gat)
- Mixpanel
- Hotjar
- Custom analytics

### 📢 Marketing Cookies
**Có thể tắt**
- Facebook Pixel
- Google Ads
- LinkedIn Insight
- Retargeting cookies

## Cách sử dụng

### 1. Setup ban đầu (Đã xong ✅)

File `App.jsx` đã được update:
```jsx
import CookieConsent from './components/ui/CookieConsent';
import { handleCookieConsentOnLoad } from './utils/cookieConsent';

function App() {
  useEffect(() => {
    handleCookieConsentOnLoad();
  }, []);

  return (
    <>
      {/* Your app components */}
      <CookieConsent />
    </>
  );
}
```

### 2. Kiểm tra consent trong code

```javascript
import { isCookieAllowed } from './utils/cookieConsent';

// Trước khi khởi tạo Analytics
if (isCookieAllowed('analytics')) {
  // Initialize Google Analytics
  initializeGA();
}

// Trước khi track events
if (isCookieAllowed('analytics')) {
  trackEvent('button_click', { button: 'signup' });
}
```

### 3. Lắng nghe consent events

```javascript
import { onCookieConsentGiven } from './utils/cookieConsent';

useEffect(() => {
  const cleanup = onCookieConsentGiven((consent) => {
    console.log('User đã đồng ý cookies:', consent);
    
    if (consent.analytics) {
      // Initialize analytics
    }
    
    if (consent.marketing) {
      // Initialize marketing tools
    }
  });
  
  return cleanup; // Cleanup on unmount
}, []);
```

### 4. Thêm link Cookie Settings

```jsx
// Trong Footer hoặc Settings page
import { Link } from 'react-router-dom';

<Link to="/cookie-settings">
  Cài đặt Cookie
</Link>
```

### 5. Tích hợp với auth-service.js

File `auth-service.js` đã sử dụng cookies, cần kiểm tra consent:

```javascript
import { isCookieAllowed } from '../utils/cookieConsent';

// Trong saveTokens()
saveTokens(tokens) {
  // Necessary cookies luôn được phép
  if (!isCookieAllowed('necessary')) {
    console.warn('Không thể lưu tokens - cookies bị từ chối');
    return;
  }
  
  // Lưu tokens vào cookie
  CookieHelper.setCookie('idToken', tokens.idToken, 1);
  // ...
}
```

## Testing

### Test 1: First Visit
1. Xóa localStorage: `localStorage.clear()`
2. Reload trang
3. ✅ Modal sẽ hiện sau 1 giây
4. ✅ Click "Chấp nhận tất cả"
5. ✅ Modal đóng và không hiện lại

### Test 2: Customize Settings
1. Xóa localStorage
2. Reload trang
3. Click "Tùy chỉnh cài đặt Cookie"
4. ✅ Hiện chi tiết 4 loại cookies
5. Bỏ chọn "Analytics" và "Marketing"
6. Click "Lưu lựa chọn"
7. Check localStorage: `localStorage.getItem('cookieConsent')`

### Test 3: Reject All
1. Xóa localStorage
2. Reload trang
3. Click "Chỉ cần thiết"
4. ✅ Chỉ necessary cookies được bật
5. Check: `isCookieAllowed('analytics')` → false

### Test 4: Cookie Settings Page
1. Truy cập `/cookie-settings`
2. ✅ Hiện các tùy chọn hiện tại
3. Thay đổi settings
4. Click "Lưu cài đặt"
5. ✅ Trang reload và apply changes

## Google Analytics Integration

### Setup Google Analytics với Cookie Consent

```javascript
// utils/analytics.js
import { isCookieAllowed } from './cookieConsent';

export const initializeGA = () => {
  if (!isCookieAllowed('analytics')) {
    console.log('📊 Google Analytics bị vô hiệu hóa');
    return;
  }

  // Initialize GA
  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID', {
    anonymize_ip: true,  // Ẩn IP cho GDPR
    cookie_flags: 'SameSite=None;Secure'
  });
};

export const trackEvent = (eventName, params = {}) => {
  if (!isCookieAllowed('analytics')) return;
  
  if (window.gtag) {
    window.gtag('event', eventName, params);
  }
};
```

### Update index.html

```html
<!-- Google Analytics - Chỉ load khi được phép -->
<script>
  // Chờ consent trước khi load GA
  window.addEventListener('cookieConsentGiven', (event) => {
    if (event.detail.analytics) {
      // Load Google Analytics script
      const script = document.createElement('script');
      script.src = 'https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID';
      document.head.appendChild(script);
    }
  });
</script>
```

## GDPR Compliance Checklist

✅ **Consent trước khi sử dụng cookies** (trừ necessary)  
✅ **Thông tin rõ ràng** về từng loại cookie  
✅ **Dễ dàng từ chối** (nút "Chỉ cần thiết")  
✅ **Dễ dàng thay đổi** preferences sau này  
✅ **Link đến Cookie Policy** và Privacy Policy  
✅ **Analytics ẩn danh IP** khi được bật  
✅ **Không tracking** khi user từ chối  
✅ **Lưu timestamp** của consent  

## Best Practices

### 1. Hiển thị modal
- ✅ Hiển thị sau 1-2 giây (không ngay lập tức)
- ✅ Không cho đóng bằng ESC/click outside
- ✅ Responsive trên mobile
- ✅ Accessible (ARIA labels)

### 2. Content
- ✅ Ngôn ngữ rõ ràng, dễ hiểu
- ✅ Không dùng legal jargon
- ✅ Giải thích lợi ích của từng loại cookie
- ✅ Link đến policy documents

### 3. Technical
- ✅ Lưu consent vào localStorage (không phải cookie)
- ✅ Dispatch events khi consent thay đổi
- ✅ Reload page sau khi update settings
- ✅ Check consent trước khi khởi tạo tracking

### 4. Legal
- ✅ Tạo Cookie Policy page
- ✅ Tạo Privacy Policy page
- ✅ List tất cả cookies được sử dụng
- ✅ Explain retention periods

## Cookie Policy Template

Tạo file `COOKIE_POLICY.md`:

```markdown
# Chính sách Cookie

Cập nhật: [Date]

## Cookies là gì?
Cookies là các file text nhỏ được lưu trên thiết bị của bạn...

## Các loại cookies chúng tôi sử dụng

### Necessary Cookies
| Cookie Name | Purpose | Duration |
|------------|---------|----------|
| idToken | Authentication | 1 hour |
| accessToken | API access | 1 hour |
| refreshToken | Token refresh | 24 hours |

### Functional Cookies
| Cookie Name | Purpose | Duration |
|------------|---------|----------|
| theme | UI theme preference | 30 days |
| language | Language selection | 30 days |

### Analytics Cookies
| Cookie Name | Purpose | Duration | Provider |
|------------|---------|----------|----------|
| _ga | Google Analytics | 2 years | Google |
| _gid | Google Analytics | 24 hours | Google |

## Cách quản lý cookies
Bạn có thể thay đổi cài đặt cookies tại [Cookie Settings](/cookie-settings)...
```

## Troubleshooting

### Modal không hiện
- Check localStorage: `localStorage.getItem('cookieConsent')`
- Clear localStorage và reload
- Check console logs

### Consent không được lưu
- Check localStorage permissions
- Check browser privacy settings
- Try different browser

### Analytics không hoạt động
- Check `isCookieAllowed('analytics')`
- Check GA script loaded
- Check network tab for GA requests

---

**Created**: October 15, 2025  
**Version**: 1.0  
**Compliance**: GDPR, CCPA, LGPD, PDPA ready
