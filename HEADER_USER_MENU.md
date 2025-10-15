# Header với User Avatar & Logout

## ✅ Đã thực hiện

### 1. **Khi chưa đăng nhập:**
- Hiển thị nút "Đăng Nhập" và "Bắt Đầu Ngay"
- Giống như trước

### 2. **Khi đã đăng nhập:**

#### Desktop View:
- ✅ **Avatar tròn** với:
  - Gradient màu xanh lá (forest-500 to forest-700)
  - Hiển thị initials của user (2 chữ cái đầu)
  - Online status indicator (chấm xanh)
  - Ring trắng xung quanh
  - Hover effect (scale lên)
  
- ✅ **User name** bên cạnh avatar (ẩn trên màn hình nhỏ)

- ✅ **Dropdown Menu** khi click vào avatar:
  - User info (avatar + tên + email)
  - Hồ sơ của tôi
  - Tiến độ cai thuốc
  - Cài đặt
  - Đăng xuất (màu đỏ)

#### Mobile View:
- ✅ Avatar tròn trong mobile menu
- ✅ User info đầy đủ
- ✅ Các menu items
- ✅ Nút logout riêng

## 🎨 UI/UX Features

### Avatar Design:
```jsx
- Size: 40px x 40px (w-10 h-10)
- Gradient: forest-500 → forest-700
- Text: White, semibold, initials
- Shadow: lg
- Ring: 2px white
- Status: Green dot (online indicator)
```

### Dropdown Menu:
```jsx
- Width: 256px (w-64)
- Background: White with shadow
- Border radius: rounded-2xl
- Animation: fade + scale
- Backdrop: Click to close
```

### Interactions:
- ✅ Hover effect trên avatar
- ✅ Click toggle dropdown
- ✅ Click backdrop để đóng
- ✅ Smooth animations
- ✅ Accessibility compliant

## 🔧 Technical Details

### Components Used:
- `useAuth()` hook từ AuthContext
- `AnimatePresence` cho animations
- Icons: FiUser, FiLogOut, FiSettings, FiHeart

### Functions:
```javascript
getUserInitials() - Lấy 2 chữ cái đầu từ tên
handleLogout() - Đăng xuất và đóng menu
```

### State Management:
```javascript
const [showUserMenu, setShowUserMenu] = useState(false);
const { user, isAuthenticated, logout } = useAuth();
```

## 📱 Responsive Design

### Desktop (≥768px):
- Avatar + Name + Dropdown
- Menu xuất hiện bên phải

### Mobile (<768px):
- Avatar trong hamburger menu
- Full user card
- Stacked menu items
- Logout button at bottom

## 🎯 User Flow

1. **User đăng nhập** → Avatar hiện lên
2. **Click avatar** → Menu dropdown xuất hiện
3. **Click backdrop hoặc menu item** → Menu đóng
4. **Click Đăng xuất** → Logout & về trang chủ

## 🚀 Next Steps

Có thể thêm:
- [ ] Upload avatar custom
- [ ] Notifications badge
- [ ] Quick stats trong dropdown
- [ ] Theme switcher
- [ ] Language switcher

## 📄 Files Changed

- ✅ `src/components/layout/Header.jsx` - Updated with user menu
- ✅ Import `useAuth` from AuthContext
- ✅ Import additional icons (FiLogOut, FiSettings, FiHeart)
- ✅ Import `AnimatePresence` from framer-motion
