# 🍪 Cookie Consent - Quick Start

## ✅ Đã hoàn thành

Hệ thống Cookie Consent đã được tích hợp hoàn toàn vào ứng dụng!

## 📦 Files đã tạo

```
src/
├── components/
│   └── ui/
│       ├── CookieConsent.jsx      # Modal hiển thị khi first visit
│       └── CookieSettings.jsx     # Trang cài đặt cookie
└── utils/
    └── cookieConsent.js           # Helper functions

COOKIE_CONSENT.md                  # Documentation đầy đủ
```

## 🚀 Demo ngay

### Bước 1: Xóa consent cũ (nếu có)
```javascript
// Mở Console (F12) và chạy:
localStorage.removeItem('cookieConsent');
```

### Bước 2: Reload trang
```
Ctrl + R (hoặc F5)
```

### Bước 3: Xem modal hiện lên
✅ Modal sẽ hiện sau **1 giây**  
✅ Không thể đóng bằng ESC  
✅ Có 3 options: "Chỉ cần thiết", "Tùy chỉnh", "Chấp nhận tất cả"

## 🎯 Các tính năng chính

### 1️⃣ Cookie Consent Modal
- ✅ Hiển thị khi lần đầu truy cập
- ✅ 4 loại cookies: Necessary, Functional, Analytics, Marketing
- ✅ Chi tiết mô tả từng loại
- ✅ Tuân thủ GDPR/CCPA

### 2️⃣ Cookie Settings Page
- ✅ Route: `/cookie-settings`
- ✅ Toggle bật/tắt từng loại cookie
- ✅ Necessary cookies không thể tắt
- ✅ Auto reload sau khi lưu

### 3️⃣ Utility Functions
```javascript
import { 
  isCookieAllowed,
  getCookieConsent,
  hasGivenConsent 
} from './utils/cookieConsent';

// Check nếu analytics được phép
if (isCookieAllowed('analytics')) {
  // Initialize Google Analytics
}
```

## 📱 Test nhanh

### Test 1: Accept All
```
1. Clear: localStorage.removeItem('cookieConsent')
2. Reload page
3. Click "Chấp nhận tất cả"
4. Check: localStorage.getItem('cookieConsent')
   → Tất cả cookies = true
```

### Test 2: Customize
```
1. Clear consent
2. Reload
3. Click "Tùy chỉnh cài đặt Cookie"
4. Bỏ chọn "Analytics" và "Marketing"
5. Click "Lưu lựa chọn"
6. Check console logs
```

### Test 3: Reject All
```
1. Clear consent
2. Reload
3. Click "Chỉ cần thiết"
4. Check: Chỉ necessary = true
```

### Test 4: Settings Page
```
1. Navigate to: http://localhost:5173/cookie-settings
2. Thay đổi preferences
3. Click "Lưu cài đặt"
4. Page auto reload
```

## 🔗 Thêm link Cookie Settings

### Trong Footer
```jsx
import { Link } from 'react-router-dom';

<Link to="/cookie-settings">
  Cài đặt Cookie
</Link>
```

### Trong Settings Menu
```jsx
<MenuItem onClick={() => navigate('/cookie-settings')}>
  <CookieIcon /> Cài đặt Cookie
</MenuItem>
```

## 🎨 Customization

### Thay đổi thời gian hiển thị
```javascript
// CookieConsent.jsx, dòng 26
setTimeout(() => {
  setOpen(true);
}, 1000); // Đổi thành 500 hoặc 2000
```

### Thay đổi style
```jsx
// CookieConsent.jsx
<Dialog 
  maxWidth="md"  // Đổi: sm, md, lg, xl
  fullWidth
  // ... thêm sx props
  sx={{ 
    '& .MuiDialog-paper': {
      borderRadius: 3,
      // Custom styles
    }
  }}
>
```

### Thêm logo
```jsx
<DialogTitle>
  <Box display="flex" alignItems="center" gap={2}>
    <Box display="flex" alignItems="center" gap={2}>
      <img src="/logo.png" alt="Company logo, small circular brand mark, static graphic with no readable text, displayed to the left of the header text Chúng tôi sử dụng Cookies, neutral and professional tone" width={40} />
      <Typography variant="h6">
        Chúng tôi sử dụng Cookies
      </Typography>
    </Box>
  </Box>
</DialogTitle>
```

## 🔐 Tích hợp với Authentication

File `auth-service.js` đã sử dụng cookies. Check consent trước khi lưu:

```javascript
// auth-service.js
import { isCookieAllowed } from '../utils/cookieConsent';

saveTokens(tokens) {
  // Necessary cookies luôn được phép
  // nhưng vẫn nên check cho chắc
  if (!hasGivenConsent()) {
    console.warn('⚠️ User chưa đồng ý cookies');
  }
  
  // Lưu tokens (necessary cookies)
  CookieHelper.setCookie('idToken', tokens.idToken, 1);
  // ...
}
```

## 📊 Tích hợp Analytics

### Google Analytics
```javascript
// utils/analytics.js
import { isCookieAllowed } from './cookieConsent';

export const initGA = () => {
  if (!isCookieAllowed('analytics')) {
    console.log('📊 Google Analytics disabled');
    return;
  }
  
  // Initialize GA
  window.gtag('config', 'GA_MEASUREMENT_ID');
};

// Track events
export const trackEvent = (action, params) => {
  if (!isCookieAllowed('analytics')) return;
  
  window.gtag('event', action, params);
};
```

### Load GA script khi được phép
```javascript
// App.jsx
useEffect(() => {
  const cleanup = onCookieConsentGiven((consent) => {
    if (consent.analytics) {
      // Load Google Analytics script
      const script = document.createElement('script');
      script.src = 'https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID';
      script.async = true;
      document.head.appendChild(script);
      
      script.onload = () => {
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', 'GA_MEASUREMENT_ID');
      };
    }
  });
  
  return cleanup;
}, []);
```

## 🌍 Translation (i18n)

Để support multi-language, tạo file translation:

```javascript
// i18n/cookieConsent.js
export const translations = {
  en: {
    title: '🍪 We use Cookies',
    description: 'We use cookies to improve your experience...',
    acceptAll: 'Accept All',
    rejectAll: 'Reject All',
    customize: 'Customize Settings',
  },
  vi: {
    title: '🍪 Chúng tôi sử dụng Cookies',
    description: 'Chúng tôi sử dụng cookies để cải thiện...',
    acceptAll: 'Chấp nhận tất cả',
    rejectAll: 'Từ chối tất cả',
    customize: 'Tùy chỉnh cài đặt',
  }
};
```

## 📋 Checklist Production

Trước khi deploy:

- [ ] Test trên Chrome, Firefox, Safari
- [ ] Test trên mobile
- [ ] Tạo Cookie Policy page (`/cookie-policy`)
- [ ] Tạo Privacy Policy page (`/privacy-policy`)
- [ ] Thêm links trong footer
- [ ] Test với Google Analytics
- [ ] Test từ chối cookies → GA không load
- [ ] Check GDPR compliance
- [ ] Thêm link Cookie Settings dễ tìm

## 🐛 Troubleshooting

### Modal không hiện
```javascript
// Check localStorage
console.log(localStorage.getItem('cookieConsent'));

// Nếu có → xóa đi
localStorage.removeItem('cookieConsent');

// Reload
location.reload();
```

### Consent không được lưu
```javascript
// Check localStorage có bị block không
try {
  localStorage.setItem('test', 'test');
  localStorage.removeItem('test');
  console.log('✅ localStorage works');
} catch (e) {
  console.error('❌ localStorage blocked:', e);
}
```

### Analytics vẫn load khi reject
```javascript
// Check consent trước khi load GA
import { isCookieAllowed } from './utils/cookieConsent';

if (isCookieAllowed('analytics')) {
  // Load GA script
} else {
  console.log('Analytics disabled by user');
}
```

## 📚 Documentation

- **Full Guide**: `COOKIE_CONSENT.md`
- **Cookie Auth**: `COOKIE_AUTH.md`
- **API Docs**: `README_API.md`

## 💡 Tips

1. **Don't annoy users**: Hiển thị modal sau 1-2 giây, không ngay lập tức
2. **Make it easy**: Nút "Accept All" nổi bật nhất
3. **Be transparent**: Giải thích rõ từng loại cookie
4. **Respect choice**: Không track khi user từ chối
5. **Easy to change**: Link Cookie Settings ở footer

## 🎉 Done!

Hệ thống Cookie Consent đã sẵn sàng! 

**Test ngay:** Clear localStorage và reload trang! 🍪
