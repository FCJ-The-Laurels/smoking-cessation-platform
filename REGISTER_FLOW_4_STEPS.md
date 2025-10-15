# 🔄 Registration Flow - 4 Steps

## ✅ Updated Flow:

### **Step 1: Email & Password Validation**
- **Fields:** Email, Password, Confirm Password
- **Action:** Validate format only (no API call)
- **Submit:** Click "Tiếp Tục" → Go to Step 2
- **Purpose:** Check email format and password match before collecting personal info

---

### **Step 2: Personal Information**
- **Fields:** 
  - Họ tên (required)
  - SĐT (optional)
  - Ngày sinh (optional)
  - Giới tính (optional)
- **Action:** Validate required fields
- **Submit:** Click "Tiếp Tục" → Go to Step 3
- **Purpose:** Collect basic personal info

---

### **Step 3: Address (Optional)**
- **Fields:**
  - Tỉnh/Thành phố (dropdown with API)
  - Quận/Huyện (dropdown cascade)
  - Phường/Xã (dropdown cascade)
- **Action:** 
  - Can skip (all optional)
  - Click "Tiếp Tục" → **API Call: register() with Cognito**
- **API:** Call AWS Cognito `signUp()` with all data:
  ```javascript
  {
    email, password, fullName, phone, 
    dateOfBirth, gender
  }
  ```
- **Result:** Cognito sends OTP to email
- **Submit:** → Go to Step 4

---

### **Step 4: OTP Verification**
- **Fields:** OTP (6 digits)
- **Action:** Enter OTP code from email
- **API:** Call `confirmSignUp(email, otp)`
- **Submit:** Click "Hoàn Tất"
- **Result:** 
  1. Verify OTP
  2. Auto-login with `login(email, password)`
  3. Close modal
  4. User is authenticated!

---

## 🔄 Complete Flow Diagram:

```
┌─────────────────────────────────────────────────────┐
│                    STEP 1                           │
│              Email & Password                       │
├─────────────────────────────────────────────────────┤
│  Email:           [________________]                │
│  Password:        [________________]                │
│  Confirm:         [________________]                │
│                                                     │
│  [Tiếp Tục →]                                      │
└─────────────────────────────────────────────────────┘
                      ↓
┌─────────────────────────────────────────────────────┐
│                    STEP 2                           │
│             Personal Information                    │
├─────────────────────────────────────────────────────┤
│  Họ tên:          [________________]                │
│  SĐT:             [________] | Ngày sinh: [______] │
│  Giới tính:       [-- Chọn --]                     │
│                                                     │
│  [← Quay Lại]    [Tiếp Tục →]                     │
└─────────────────────────────────────────────────────┘
                      ↓
┌─────────────────────────────────────────────────────┐
│                    STEP 3                           │
│              Address (Optional)                     │
├─────────────────────────────────────────────────────┤
│  Tỉnh/TP:         [-- Chọn tỉnh/thành --]         │
│  Quận/Huyện:      [-- Chọn --] | Phường: [------] │
│                                                     │
│  [← Quay Lại]    [Tiếp Tục →]                     │
└─────────────────────────────────────────────────────┘
                      ↓
              🔥 API CALL TO COGNITO
              register({ email, password, 
                fullName, phone, dob, gender })
                      ↓
              📧 OTP sent to email
                      ↓
┌─────────────────────────────────────────────────────┐
│                    STEP 4                           │
│               OTP Verification                      │
├─────────────────────────────────────────────────────┤
│  Nhập mã OTP đã gửi đến user@email.com:           │
│                                                     │
│         [ _ ]  [ _ ]  [ _ ]  [ _ ]  [ _ ]  [ _ ]  │
│                                                     │
│  Gửi lại OTP sau 60s                               │
│                                                     │
│  [← Quay Lại]    [Hoàn Tất →]                     │
└─────────────────────────────────────────────────────┘
                      ↓
          🔥 API CALL: confirmSignUp()
                      ↓
          ✅ OTP Verified
                      ↓
          🔥 API CALL: login()
                      ↓
          🎉 Auto Login Success!
                      ↓
            Close Modal → User Authenticated
```

---

## 🎯 Key Changes from Previous (3-step):

### Old Flow (3 steps):
1. Email + Password → **register() immediately** (❌ Error!)
2. Personal Info
3. OTP

### New Flow (4 steps):
1. Email + Password → **Validate only**
2. Personal Info → **Validate only**
3. Address (optional) → **register() here** ✅
4. OTP → Verify & Login

---

## ✅ Why This is Better:

1. **No premature API calls** - Step 1 just validates format
2. **Collect full data first** - All info ready before calling Cognito
3. **Better UX** - User sees all steps before commitment
4. **Optional address** - Can skip if not needed
5. **Clear separation** - Each step has single responsibility

---

## 🔧 Validation Rules:

### Step 1:
```javascript
registerStep1Schema = z.object({
  email: z.string().trim().regex(emailRegex),
  password: z.string().min(6),
  confirmPassword: z.string().min(6),
}).refine(d => d.password === d.confirmPassword);
```

### Step 2:
```javascript
registerStep2Schema = z.object({
  fullName: z.string().trim().min(2, "Tên quá ngắn"),
  phone: z.string().optional(),
  dateOfBirth: z.string().optional(),
  gender: z.string().optional(),
});
```

### Step 3 (all optional):
```javascript
registerStep3Schema = z.object({
  province: z.string().optional(),
  district: z.string().optional(),
  ward: z.string().optional(),
});
```

### Step 4:
```javascript
registerStep4Schema = z.object({
  otp: z.string().length(6, "OTP 6 số")
});
```

---

## 📊 Form State:

```javascript
{
  // Step 1
  email: "",
  password: "",
  confirmPassword: "",
  
  // Step 2
  fullName: "",
  phone: "",
  dateOfBirth: "",
  gender: "",
  
  // Step 3
  province: "",
  district: "",
  ward: "",
  
  // Step 4
  otp: "",
}
```

---

## 🚀 API Calls Summary:

| Step | Action | API Called | Purpose |
|------|--------|------------|---------|
| 1 | Submit | **None** | Validate format only |
| 2 | Submit | **None** | Validate & collect info |
| 3 | Submit | ✅ `register()` | Create Cognito user + send OTP |
| 4 | Submit | ✅ `confirmSignUp()` | Verify OTP |
| 4 | After verify | ✅ `login()` | Auto authenticate |

---

## 🎨 Button Labels:

| Step | Button Text | Action |
|------|-------------|--------|
| 1 | "Tiếp Tục" | Go to Step 2 |
| 2 | "Tiếp Tục" | Go to Step 3 |
| 3 | "Tiếp Tục" | Call API + Go to Step 4 |
| 4 | "Hoàn Tất" | Verify + Login + Close |

---

## ⚡ Test Flow:

1. Open http://localhost:5174
2. Click "Đăng Ký"
3. **Step 1:** Enter email + password → "Tiếp Tục"
4. **Step 2:** Enter name + optional info → "Tiếp Tục"
5. **Step 3:** Select address or skip → "Tiếp Tục" (API called here)
6. **Step 4:** Check email, enter OTP → "Hoàn Tất"
7. ✅ Auto-login → Modal closes → Authenticated!

---

## 🐛 Error Handling:

- **Step 1-2:** Client-side validation only
- **Step 3:** Cognito errors (email exists, weak password, etc.)
- **Step 4:** Invalid OTP, expired OTP

---

## 📝 Next Enhancements (Optional):

1. **Add email existence check in Step 1** using Cognito API
2. **Save address to custom attributes** or backend DB
3. **Add "Skip" button** in Step 3 for faster flow
4. **Show progress bar** (25% → 50% → 75% → 100%)
5. **Remember last step** if user refreshes

---

**Updated!** 🎉 Giờ flow đã hợp lý: validate → collect → register → verify
