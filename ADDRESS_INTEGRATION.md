# 📍 Tích hợp Địa chỉ Việt Nam vào AuthModal

## ✅ Đã hoàn thành:

### 1. Custom Hook: `useVietnamAddress`
**File:** `src/hooks/useVietnamAddress.js`

Hook sử dụng API miễn phí từ **provinces.open-api.vn** để lấy:
- 63 Tỉnh/Thành phố
- Quận/Huyện theo Tỉnh
- Phường/Xã theo Quận

**API Endpoints:**
- `GET /api/p/` - Lấy tất cả tỉnh/thành
- `GET /api/p/{code}?depth=2` - Lấy quận/huyện theo tỉnh
- `GET /api/d/{code}?depth=2` - Lấy phường/xã theo quận

**Đặc điểm:**
- ✅ Miễn phí, không cần API key
- ✅ Tự động fetch provinces khi mount
- ✅ Loading states & error handling
- ✅ Cascade loading (Tỉnh → Quận → Phường)

---

### 2. Updated AuthModal
**File:** `src/components/layout/AuthModal.jsx`

**Thay đổi:**

#### Form State (+3 fields):
```javascript
{
  email: "",
  password: "",
  confirmPassword: "",
  fullName: "",
  phone: "",
  dateOfBirth: "",
  gender: "",
  province: "",    // ← NEW
  district: "",    // ← NEW
  ward: "",        // ← NEW
  otp: "",
}
```

#### RegisterStep2 Component:
- ✅ Thêm 3 dropdown địa chỉ với MUI TextField
- ✅ Cascade logic: Chọn Tỉnh → Load Quận → Chọn Quận → Load Phường
- ✅ Disable state: Quận disabled khi chưa chọn Tỉnh, Phường disabled khi chưa chọn Quận
- ✅ Icon FiMapPin cho Tỉnh/Thành dropdown
- ✅ Size="small" & fontSize: 0.9rem matching existing style

---

## 🎯 Layout Form Step 2:

```
┌────────────────────────────────────────┐
│  Họ tên                 [Nguyễn Văn A] │
├──────────────────┬─────────────────────┤
│  SĐT (tuỳ chọn)  │  Ngày sinh          │
│  [090...]        │  [DD/MM/YYYY]       │
├──────────────────┴─────────────────────┤
│  Giới tính (tuỳ chọn)   [-- Chọn --]   │
├────────────────────────────────────────┤
│  Tỉnh/Thành phố        [-- Chọn --]    │
├──────────────────┬─────────────────────┤
│  Quận/Huyện      │  Phường/Xã          │
│  [-- Chọn --]    │  [-- Chọn --]       │
└──────────────────┴─────────────────────┘
```

---

## 🔧 Cách sử dụng:

### 1. Test trong browser:
```bash
# Dev server đang chạy tại:
http://localhost:5174

# Bước test:
1. Click "Đăng Ký" button trên homepage
2. Nhập email + password (Bước 1)
3. Click "Tiếp Tục" → Đến Step 2
4. Chọn "Tỉnh/Thành phố" → Dropdown sẽ load quận/huyện
5. Chọn "Quận/Huyện" → Dropdown sẽ load phường/xã
6. Chọn "Phường/Xã"
```

### 2. Dữ liệu được lưu:
```javascript
form.province = "1"           // Code tỉnh (VD: 1 = Hà Nội)
form.district = "1"           // Code quận (VD: 1 = Ba Đình)
form.ward = "00001"           // Code phường (VD: 00001 = Phúc Xá)
```

**Lưu ý:** Hiện tại lưu **CODE** thay vì **TÊN**. Nếu muốn lưu tên, cần update logic:

```javascript
// Option 1: Lưu cả code và name
const selectedProvince = provinces.find(p => p.code === provinceCode);
update("province", { code: provinceCode, name: selectedProvince.name });

// Option 2: Chỉ lưu name
update("province", selectedProvince.name);
```

---

## 📊 Database Schema Mapping:

Theo ER diagram, table `user_info` có field:
- `address` (TEXT) - Địa chỉ đầy đủ

**Khuyến nghị lưu:**
```javascript
// Ghép thành 1 string khi submit
const fullAddress = `${wardName}, ${districtName}, ${provinceName}`;

// Hoặc lưu JSON
const addressData = {
  province: { code: 1, name: "Hà Nội" },
  district: { code: 1, name: "Ba Đình" },
  ward: { code: "00001", name: "Phúc Xá" },
  fullAddress: "Phường Phúc Xá, Quận Ba Đình, Hà Nội"
};
```

---

## 🚀 Next Steps:

### 1. Update Cognito Custom Attributes (Optional):
Nếu muốn lưu địa chỉ vào Cognito:
```javascript
// auth-service.ts - signUp()
new CognitoUserAttribute({ 
  Name: 'address', 
  Value: `${form.ward}, ${form.district}, ${form.province}` 
})
```

### 2. Update Backend API:
Khi gửi registration data đến backend, include:
```json
{
  "email": "user@example.com",
  "fullName": "Nguyễn Văn A",
  "province": "1",
  "district": "1", 
  "ward": "00001",
  "fullAddress": "Phường Phúc Xá, Quận Ba Đình, Hà Nội"
}
```

### 3. Validation (Optional):
Thêm vào `registerStep2Schema` nếu địa chỉ là required:
```javascript
const registerStep2Schema = z.object({
  fullName: z.string().trim().min(2, "Tên quá ngắn"),
  phone: z.string().optional(),
  dateOfBirth: z.string().optional(),
  gender: z.string().optional(),
  province: z.string().min(1, "Vui lòng chọn tỉnh/thành"),  // NEW
  district: z.string().min(1, "Vui lòng chọn quận/huyện"),  // NEW
  ward: z.string().min(1, "Vui lòng chọn phường/xã"),       // NEW
});
```

---

## 🎨 UI/UX Features:

✅ **Cascade Loading:** Tự động load data khi chọn parent  
✅ **Disabled States:** Prevent chọn sai thứ tự  
✅ **Consistent Styling:** Match với existing fields (size="small", fontSize: 0.9rem)  
✅ **Icons:** FiMapPin cho visual clarity  
✅ **Loading States:** Hook có `loading` flag (có thể hiển thị spinner)  
✅ **Error Handling:** Hook có `error` state  
✅ **Reset on Change:** Clear district/ward khi đổi province  

---

## 📚 API Reference:

**provinces.open-api.vn** - Free, no authentication required

### Response Format:

#### Provinces:
```json
[
  {
    "name": "Thành phố Hà Nội",
    "code": 1,
    "codename": "thanh_pho_ha_noi",
    "division_type": "thành phố trung ương",
    "phone_code": 24
  }
]
```

#### Districts:
```json
{
  "name": "Thành phố Hà Nội",
  "code": 1,
  "districts": [
    {
      "name": "Quận Ba Đình",
      "code": 1,
      "codename": "quan_ba_dinh",
      "division_type": "quận",
      "province_code": 1
    }
  ]
}
```

#### Wards:
```json
{
  "name": "Quận Ba Đình",
  "code": 1,
  "wards": [
    {
      "name": "Phường Phúc Xá",
      "code": "00001",
      "codename": "phuong_phuc_xa",
      "division_type": "phường",
      "district_code": 1
    }
  ]
}
```

---

## ⚠️ Lưu ý quan trọng:

1. **API Rate Limit:** API khuyến nghị không lạm dụng `depth=3` vì chi phí server. Hook này dùng `depth=2` và gọi 2 lần riêng biệt.

2. **Data Caching:** Nếu cần optimize, có thể cache provinces data vào localStorage:
```javascript
// Trong useVietnamAddress.js
const CACHE_KEY = 'vietnam_provinces_cache';
const CACHE_DURATION = 7 * 24 * 60 * 60 * 1000; // 7 days
```

3. **Offline Support:** Nếu cần offline, cài package `vietnam-provinces` thay vì dùng API.

---

## 🐛 Troubleshooting:

### Dropdown không load data:
- Check console log xem có lỗi API không
- Verify network tab: `https://provinces.open-api.vn/api/p/`
- Check CORS issues (API này đã enable CORS)

### Dropdown bị disabled:
- Đảm bảo đã chọn parent dropdown trước
- Check `form.province` và `form.district` values

### Data không save:
- Kiểm tra `update()` function có được gọi không
- Console.log `form` state để verify

---

**Hoàn thành!** 🎉 AuthModal giờ đã có dropdown địa chỉ Việt Nam đầy đủ!
