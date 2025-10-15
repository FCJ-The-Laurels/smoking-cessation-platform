<!-- f3b75d86-3f7b-4ff8-a8b8-8bb4f5b0c911 22f71c7f-a13e-467e-a455-dac9e410816e -->
# Nền video toàn màn hình + Parallax cho HomePage

## Mục tiêu

- Hiển thị video nền toàn màn hình (fixed) trong `HomePage`, nội dung (Hero, Statistics, Footer) cuộn phía trên.
- Thêm lớp phủ (overlay gradient) để đảm bảo độ tương phản chữ.
- Áp dụng parallax nhẹ cho các section bằng `useParallax.jsx` hiện có.

## Files ảnh hưởng

- `src/components/layout/Layout.jsx`: Bao video nền cố định ở root layout (tùy chọn) hoặc chỉ bao quanh nội dung home.
- `src/pages/HomePage.jsx`: Bọc nội dung bằng container có `position: relative` và `z-index` > video.
- `src/App.css` (hoặc `index.css`): Thêm style cho lớp video nền và overlay.
- `src/components/sections/HeroSection.jsx`, `src/components/sections/StatisticsSection.jsx`: Gắn parallax nhẹ, đảm bảo nền trong suốt.
- `src/components/layout/Footer.jsx`: Đảm bảo tương phản và z-index nằm trên video.

## Thay đổi chính (tóm tắt)

- Tạo/nhúng component nền video (fixed, full-bleed):
- Nguồn: `src/video/background.mp4` (đã có).
- Thuộc tính: `autoPlay`, `muted`, `loop`, `playsInline`.
- Style: `position: fixed; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 0;`
- Overlay: `position: fixed; inset: 0; background: linear-gradient(...); opacity ~0.4; z-index: 1;`
- Nội dung trang: bọc `HomePage` trong container `position: relative; z-index: 2;` + padding-top/bottom để tránh che khuất.
- Parallax: sử dụng `useParallax.jsx` để áp dụng `transform: translateY` nhẹ cho `HeroSection` và `StatisticsSection`.
- Mobile/hiệu năng: giảm hiệu ứng parallax khi `prefers-reduced-motion` hoặc màn nhỏ.

## Gợi ý snippet (rút gọn, không ràng buộc)

- CSS lớp nền video và overlay trong `App.css`:
- `.bg-video` (fixed cover), `.bg-overlay` (gradient, z-1), `.page-content` (relative, z-2).
- JSX: chèn 2 div/video fixed (video + overlay) trước nội dung trang; các section giữ nền trong suốt.

## Kiểm thử nhanh

- Desktop/Chrome: kiểm tra autoplay (muted), cuộn mượt, độ tương phản chữ.
- Mobile: kiểm tra `playsInline`, tắt âm, fallback ảnh nếu cần.
- Kiểm tra Lighthouse: không tụt nặng Performance/Accessibility.

### To-dos

- [ ] Thêm lớp CSS cho nền video, overlay, content z-index
- [ ] Chèn video nền fixed + overlay vào Layout hoặc HomePage
- [ ] Bọc nội dung HomePage với container relative z-2 và spacing
- [ ] Áp dụng parallax nhẹ cho HeroSection và StatisticsSection
- [ ] Điều chỉnh overlay, prefers-reduced-motion, kiểm tra mobile/SEO