# 🔐 Hướng Dẫn Cấu Hình AWS Cognito

## 1. Tạo User Pool trên AWS Console

### Bước 1: Truy cập AWS Cognito
1. Đăng nhập AWS Console: https://console.aws.amazon.com/
2. Tìm và chọn service **Cognito**
3. Click **"Create user pool"**

### Bước 2: Cấu hình Sign-in Experience
- **Provider types**: Chọn **Cognito user pool**
- **Cognito user pool sign-in options**: Chọn ☑️ **Email**
- Click **Next**

### Bước 3: Cấu hình Security Requirements
**Password policy:**
- Chọn **Cognito defaults** hoặc **Custom** theo nhu cầu
- Khuyến nghị: Minimum length 8, require uppercase, lowercase, numbers

**Multi-factor authentication (MFA):**
- Chọn **Optional** (người dùng tự chọn)
- Hoặc **No MFA** nếu chưa cần

**User account recovery:**
- Chọn ☑️ **Enable self-service account recovery**
- Recovery method: **Email only**

Click **Next**

### Bước 4: Cấu hình Sign-up Experience
**Self-service sign-up:**
- ☑️ Enable self-registration

**Attribute verification and user account confirmation:**
- ☑️ Allow Cognito to automatically send messages to verify attributes
- Chọn **Send email message, verify email address**

**Required attributes:**
- ☑️ email (required)
- ☑️ name (required)
- Optional: phone_number, birthdate, gender (nếu cần)

Click **Next**

### Bước 5: Cấu hình Message Delivery
**Email provider:**
- Chọn **Send email with Cognito** (dễ setup, có giới hạn 50 emails/day)
- Hoặc **Send email with Amazon SES** (production, không giới hạn)

**FROM email address:**
- Để mặc định hoặc nhập email của bạn (nếu dùng SES)

Click **Next**

### Bước 6: Integrate Your App
**User pool name:**
- Nhập tên: `smoking-cessation-pool` hoặc tùy ý

**Hosted authentication pages:**
- ⬜ Không cần (vì đã có UI riêng)

**Initial app client:**
- App client name: `smoking-cessation-web-client`
- Client secret: **Don't generate a client secret** (quan trọng!)
- Authentication flows:
  - ☑️ ALLOW_USER_PASSWORD_AUTH
  - ☑️ ALLOW_REFRESH_TOKEN_AUTH
  - ☑️ ALLOW_USER_SRP_AUTH

Click **Next**

### Bước 7: Review and Create
- Xem lại toàn bộ cấu hình
- Click **Create user pool**

---

## 2. Lấy Thông Tin Cấu Hình

Sau khi tạo xong, bạn sẽ thấy User Pool overview:

### User Pool ID
Ở trang User Pool overview, copy giá trị **User pool ID**:
```
ap-southeast-1_XXXXXXXXX
```

### App Client ID
1. Click tab **"App integration"**
2. Scroll xuống phần **"App clients and analytics"**
3. Click vào tên client bạn vừa tạo
4. Copy giá trị **Client ID**:
```
xxxxxxxxxxxxxxxxxxxxxxxxxx
```

### Region
Region là phần đầu của User Pool ID:
- `ap-southeast-1` (Singapore)
- `us-east-1` (N. Virginia)
- `eu-west-1` (Ireland)
- etc.

---

## 3. Cấu Hình Project

### Bước 1: Copy file .env.example
```bash
cp .env.example .env.local
```

### Bước 2: Điền thông tin vào .env.local
```bash
# AWS Cognito - Điền thông tin từ AWS Console
VITE_COGNITO_USER_POOL_ID=ap-southeast-1_hzot4OSdv
VITE_COGNITO_CLIENT_ID=your-app-client-id-here
VITE_COGNITO_REGION=ap-southeast-1

# API Configuration (Backend của bạn)
VITE_API_BASE_URL=https://api.yourdomain.com

# App Settings
VITE_APP_ENV=development
VITE_APP_URL=http://localhost:5173
VITE_DEBUG_MODE=true
```

### Bước 3: Cài đặt dependencies
```bash
npm install
```

### Bước 4: Chạy development server
```bash
npm run dev
```

---

## 4. Kiểm Tra Cấu Hình

### Test Authentication Flow

1. **Mở app**: http://localhost:5173
2. **Click nút Đăng Ký** (Sign Up)
3. **Điền thông tin:**
   - Email: your-email@example.com
   - Password: Test@123456 (phải đủ mạnh)
   - Họ tên: Nguyễn Văn A
   - (Optional) Phone, Birthday, Gender
4. **Click Tiếp Tục**
5. **Kiểm tra email** và nhập mã OTP (6 số)
6. **Click Hoàn Tất** → Sẽ tự động login

### Kiểm tra Console
Mở DevTools (F12), tab Console, bạn sẽ thấy:
```
🔐 Cognito Config: {userPoolId: "ap-southeast-1_...", region: "ap-southeast-1", ...}
🔵 API Request: {method: "POST", url: "/user/profile", hasToken: true}
```

### Kiểm tra AWS Console
1. Quay lại AWS Cognito Console
2. Chọn User Pool của bạn
3. Tab **"Users"** → Sẽ thấy user mới đăng ký
4. Status: **CONFIRMED** (đã verify email)

---

## 5. Troubleshooting

### Lỗi: "Missing Cognito configuration"
- Kiểm tra file `.env.local` đã tạo chưa
- Restart dev server: `npm run dev`

### Lỗi: "User pool client does not exist"
- Kiểm tra `VITE_COGNITO_CLIENT_ID` đúng không
- Đảm bảo Client Secret = **disabled**

### Lỗi: "Password does not conform to policy"
- Password cần ít nhất 8 ký tự
- Có chữ hoa, chữ thường, số, ký tự đặc biệt
- Ví dụ hợp lệ: `Test@123456`

### Không nhận được email OTP
- Kiểm tra spam folder
- Nếu dùng "Send with Cognito": giới hạn 50 emails/day
- Production nên dùng Amazon SES

### Token hết hạn
- Token Cognito hết hạn sau 1 giờ
- API client sẽ tự động refresh token
- Nếu refresh fail → auto logout → redirect login

---

## 6. Production Checklist

### Security
- [ ] Bật MFA (Multi-factor authentication)
- [ ] Cấu hình Advanced security (bot detection)
- [ ] Set up rate limiting
- [ ] Enable CloudWatch logs

### Email
- [ ] Chuyển sang Amazon SES
- [ ] Verify domain cho FROM address
- [ ] Custom email templates
- [ ] Monitor bounce rates

### Monitoring
- [ ] Set up CloudWatch alarms
- [ ] Monitor sign-up/login metrics
- [ ] Track failed authentication attempts
- [ ] Set up SNS notifications

### Compliance
- [ ] Configure data retention policies
- [ ] Set up audit logs
- [ ] Review attribute permissions
- [ ] GDPR compliance (nếu có EU users)

---

## 7. Tài Liệu Tham Khảo

- [AWS Cognito Documentation](https://docs.aws.amazon.com/cognito/)
- [Cognito User Pool Best Practices](https://docs.aws.amazon.com/cognito/latest/developerguide/cognito-user-pool-best-practices.html)
- [Amazon Cognito Identity SDK for JavaScript](https://github.com/aws-amplify/amplify-js/tree/main/packages/amazon-cognito-identity-js)

---

## 8. Contact & Support

Nếu gặp vấn đề:
1. Kiểm tra AWS CloudWatch Logs
2. Xem console logs trong browser (F12)
3. Check AWS Service Health Dashboard
4. Contact AWS Support (nếu có plan)

---

**Lưu ý:** File `.env.local` chứa thông tin nhạy cảm, **KHÔNG commit vào Git!**
