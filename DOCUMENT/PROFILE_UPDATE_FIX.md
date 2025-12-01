# Profile Update Fix - Field Mapping

## Vấn đề đã sửa

### 1. Field Names không khớp giữa Frontend và Backend

**Frontend (ProfilePage)** sử dụng:
```javascript
{
  name: "...",
  phone: "...",
  avatar: "..."
}
```

**Backend API** expect:
```javascript
{
  fullName: "...",
  phoneNumber: "...",
  avatarUrl: "...",
  address: "..."
}
```

### 2. Endpoint cũ không còn dùng

- `BACKEND_API.user.profile` → Deprecated
- `BACKEND_API.user.updateProfile` → Deprecated

Đã chuyển sang dùng:
- `BACKEND_API.user.info` → GET user info by userId
- `BACKEND_API.user.patchInfoByUserId` → PATCH update by userId

---

## Giải pháp

### File đã sửa:

#### 1. [ProfilePage.jsx](src/pages/ProfilePage.jsx)

**Fetch data - Map backend → frontend:**
```javascript
const infoData = await userService.getUserInfo();

const mappedProfile = {
  name: infoData.fullName,        // Backend field
  email: user?.email,
  phone: infoData.phoneNumber,    // Backend field
  avatar: infoData.avatarUrl,     // Backend field
  address: infoData.address,
};

setProfile(mappedProfile);
```

**Update data - Map frontend → backend:**
```javascript
const updateData = {
  fullName: editData.name,        // Frontend field
  phoneNumber: editData.phone,    // Frontend field
  avatarUrl: editData.avatar,     // Frontend field
  address: editData.address || "",
};

await userService.updateProfile(updateData);
```

**Response - Map backend → frontend:**
```javascript
setProfile({
  name: response.fullName,        // Backend field
  email: profile.email,
  phone: response.phoneNumber,    // Backend field
  avatar: response.avatarUrl,     // Backend field
});
```

#### 2. [user.service.js](src/service/user.service.js)

**getProfile() - Alias method:**
```javascript
async getProfile() {
  // Backward compatibility - redirect to getUserInfo()
  const response = await this.getUserInfo();
  return response;
}
```

#### 3. [api.config.js](src/config/api.config.js)

**Deprecated old endpoints:**
```javascript
// DEPRECATED - do not use
// profile: `/api/user-info/by-user-id`
// updateProfile: `/api/user-info/by-user-id`

// USE THESE INSTEAD:
info: `/api/user-info/by-user-id`,          // GET
patchInfoByUserId: `/api/user-info`,        // PATCH
```

---

## Field Mapping Reference

| Frontend Field | Backend Field | Type | Example |
|---------------|---------------|------|---------|
| `name` | `fullName` | string | "Nguyễn Văn A" |
| `phone` | `phoneNumber` | string | "+84987654321" |
| `avatar` | `avatarUrl` | string | "https://..." |
| `email` | N/A (from Cognito) | string | "user@example.com" |
| `address` | `address` | string | "Hà Nội, Việt Nam" |

---

## Testing

### Test GET profile:
```javascript
const profile = await userService.getUserInfo();
// Returns: { fullName, phoneNumber, avatarUrl, address }
```

### Test UPDATE profile:
```javascript
await userService.updateProfile({
  fullName: "Nguyễn Văn B",
  phoneNumber: "+84123456789",
  avatarUrl: "https://example.com/avatar.jpg",
  address: "TP.HCM, Việt Nam"
});
```

### Test từ UI:
1. Login vào hệ thống
2. Vào trang Profile (`/profile`)
3. Click "Chỉnh sửa hồ sơ"
4. Thay đổi tên và số điện thoại
5. Click "Lưu thay đổi"
6. Verify thông tin đã được cập nhật

---

## Migration Guide

Nếu code cũ đang dùng:

```javascript
// ❌ OLD - Don't use
await api.get(BACKEND_API.user.profile);
await api.put(BACKEND_API.user.updateProfile, data);
```

Thay bằng:

```javascript
// ✅ NEW - Use this
await userService.getUserInfo();
await userService.updateProfile(data);
```

---

## Common Issues

### Issue 1: "Invalid UUID string: by-user-id"
**Nguyên nhân:** Đang gọi endpoint `/api/user-info/by-user-id` với method PUT

**Giải pháp:** Dùng `userService.updateProfile()` thay vì trực tiếp gọi API

### Issue 2: Field values là `undefined`
**Nguyên nhân:** Field names không khớp (name vs fullName)

**Giải pháp:** Dùng mapping đã cung cấp trong ProfilePage.jsx

### Issue 3: 404 User not found
**Nguyên nhân:** User chưa có record trong database

**Giải pháp:** `ensureUserExists()` sẽ tự động tạo empty record

---

## Next Steps

1. ✅ Field mapping đã được sửa
2. ✅ Auto-create user đã implement
3. ⏳ Cần setup API Gateway PATCH route (xem [SETUP_API_GATEWAY_README.md](SETUP_API_GATEWAY_README.md))
4. ✅ Test update profile từ UI

---

**Last Updated:** 2025-12-01
**Related Files:**
- [ProfilePage.jsx](src/pages/ProfilePage.jsx)
- [user.service.js](src/service/user.service.js)
- [api.config.js](src/config/api.config.js)
- [README_API (2).md](DOCUMENT/README_API%20(2).md)
