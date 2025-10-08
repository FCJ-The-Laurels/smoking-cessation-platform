# Roadmap / TODO (SmokeFree Platform)

Chú ý: Không dùng emoji. Các mục ưu tiên gắn tiền tố biểu tượng gợi ý (React Icons gợi ý dùng khi triển khai UI: FiFlag, FiTarget, FiZap, FiCheckCircle, FiClock, FiAlertTriangle, FiTrendingUp, FiShield, FiActivity).

Repo stack: React 19 + Vite (rolldown), TailwindCSS 3.4.x, Framer Motion 12, react-router-dom 7, custom healing palette.

Scripts: `npm run dev`, `npm run build`, `npm run preview`, `npm run lint`.

## 0. Guiding Principles
- Consistent healing brand (sage / forest / mint / golden / rose / teal) – no reintroduction của màu tối gây nặng nề.
- Progressive enhancement: core content hiển thị ngay cả khi tắt JS / animation.
- Tối ưu cảm xúc: chiều sâu (depth), motion tinh tế (micro + macro), social proof rõ.
- Accessibility baseline: contrast AA, focus states, reduced motion fallback, semantic landmarks, single <h1>.
- Performance: Hero < 2.2s LCP desktop, < 3.0s mobile 4G; bundle JS initial < 200KB gzip.

## 1. Week 1 – Foundation Upgrade (Critical)
1.1 Background Refactor
- Thay nền hero tối sang nền sáng #4 (Forest → Sage Ambient) hoặc #7 (Dual Radial Glow) (đang chờ xác nhận) → cập nhật heading colors & glass badges.
- Xóa overlay cũ mix-blend nếu không còn cần trên nền sáng.

1.2 CTA Rework
- Button variants: forest (primary), golden (highlight), ghost (outline neutral) giàu hover feedback (scale, sweep, subtle glow).
- Copy test A/B: "Bắt Đầu Miễn Phí Ngay" vs "Khởi Đầu Miễn Phí".

1.3 Typography Rebalance
- Áp dụng clamp cho h1/h2/body; đảm bảo line-length tối đa ~72ch.
- Thêm utility `.text-balance` (CSS `text-wrap: balance;` nếu cần) cho headings.

1.4 Trust Badges Enhancement
- Tăng contrast (bg-white/60 trên nền sáng hoặc forest-50/80), icon size 20→24, thêm pulse dot.

1.5 Motion Introduction
- Stagger fade-in hero: heading → body → CTAs → badges → scroll indicator.
- Giảm / tắt parallax khi prefers-reduced-motion.

1.6 Lint & Code Hygiene
- Thêm prop-types cho tất cả components còn thiếu (pages/layout/sections).
- Chạy lint fix + eslint config minor rules (e.g. react-hooks exhaustive-deps).

Deliverables Week 1:
- Updated `HeroSection.jsx` with new bright background + accessible color adjustments.
- Badge component or reuse fragment standardized.
- A/B copy placeholders prepared.

## 2. Week 2 – Performance, A11y, SEO
2.1 Performance
- Lazy load heavy non-critical assets (video, background decorative images) sau 500ms idle.
- Add preconnect / preload: fonts, critical CSS.
- Introduce rollup visualizer (analyze build). Remove dead imports.

2.2 Accessibility
- Contrast audit: run tooling (axe devtools) & fix failing tokens.
- Add skip link in layout (nếu chưa) + ensure focus ring consistent.
- Add aria-labels cho buttons icon-only (scroll, video play nếu tách icon).
- Implement reduced motion guard (Framer `useReducedMotion`).

2.3 SEO & Metadata
- Component `SEOHead` (title, description, OpenGraph, Twitter, schema). Non-Next: inject via `index.html` + dynamic update (optional) with react-helmet-async (cân nhắc thêm dependency).
- Add structured data Organization + WebApplication (định nghĩa trong requirement).

2.4 Mobile Responsiveness
- Validate breakpoints; consider adding `xs: '375px'` alias.
- Optimize tap targets (≥44px) for nav & buttons.

Deliverables Week 2:
- Lighthouse baseline report before/after (markdown snapshot).
- `SEOHead.jsx` added.
- Accessibility checklist markdown.

## 3. Week 3 – Advanced Interaction & Parallax
3.1 Animated Counter
- Component `AnimatedCounter` (count-up 0 → 50,000+ with easing; formatting locale vi-VN).
- Integrate vào hero social proof.

3.2 Magnetic & Tilt Effects
- `MagneticButton` for primary CTA (bounded displacement ±10px).
- `TiltCard` wrapper for trust badge cluster (perspective subtle).

3.3 Multi-Layer Parallax
- Layers: L1 radial BG, L2 soft pattern/noise, L3 floating particles / shapes, L4 content.
- Use Framer `useScroll` + `useTransform`; degrade gracefully.

3.4 Feedback Microcopy
- Inline encouraging microcopy near CTA (ví dụ: "Không cần thẻ • 1 phút đăng ký").

Deliverables Week 3:
- New interactive components exported via `components/interactive/`.
- Hero section refactored to use layered strategy.

## 4. Week 4 – Data, Testing, Analytics
4.1 A/B Testing Harness
- Simple variant util `getVariant(testKey)` using localStorage + event dispatch (no external dependency).
- Test: Background (static gradient vs dual radial) & CTA copy.

4.2 Analytics Instrumentation
- Hook utility `useTrack(eventName, payload)` stub (later integrate GA4 / self-hosted).
- Track: cta_click, scroll_depth, time_on_hero, variant_assignment.

4.3 Feedback Widget (Lightweight)
- Slide-over or modal with rating (1–5) + optional text; POST placeholder `/api/feedback` (mock for now).

4.4 Web Vitals Logging
- Light wrapper capturing LCP, CLS, FID to console (optionally send to endpoint later).

Deliverables Week 4:
- `utils/abtest.js`, `utils/analytics.js`.
- `FeedbackWidget.jsx`.
- Docs: how to read events.

## 5. Week 5 – Optimization & Hardening
5.1 Bundle & Code Splitting
- Dynamic import rarely-used sections beyond initial fold.
- Tree-shake unused react-icons (import direct icon path).

5.2 Asset Strategy
- Convert hero decorative PNG → optimized WebP/AVIF.
- Font subsetting (Inter: only used weights).

5.3 Security & Headers (Deployment Prep)
- Document CSP policy (script-src 'self'; img-src 'self' data:; media-src 'self').
- Add integrity attributes for external resources (if any introduced later).

5.4 Automated Checks
- Add Git hook (lint-staged) for lint + type-check (if TS introduced later).
- Option: Add Playwright smoke test (landing page loads, CTA exists, counter animates).

Deliverables Week 5:
- Visualizer screenshot after optimization.
- Security checklist markdown.

## 6. Stretch Goals (Optional / Post Week 5)
- Internationalization skeleton (vi / en switch) using simple context.
- Theming system alias (semantic tokens: brand-bg, brand-accent, brand-surface) to ease future palette swap.
- Offline support (PWA manifest + service worker precache critical shell).
- Server rendering or static pre-render (consider migrating to Astro / Next if SEO-critical).

## 7. Task Granularity (Actionable Backlog)
Short-form items (can be issued as tickets):
- hero: replace dark bg with bright ambient (#4) & adjust text colors.
- hero: add radial overlay utilities.
- hero: implement AnimatedCounter.
- hero: integrate reduced motion (prefers-reduced-motion) branch.
- buttons: unify sizing scale (xs, sm, md, lg, xl) with consistent paddings.
- buttons: add loading state pattern.
- badges: redesign with pulse dot + improved contrast.
- layout: add skip link.
- layout: SEOHead injection.
- perf: add preload for fonts, measure LCP (log once).
- perf: lazy load video after idle callback.
- motion: staggering utility wrapper (higher-order component).
- a11y: run axe & fix reported color/aria issues.
- analytics: implement getVariant + track assignments.
- feedback: modal component MVP.
- testing: add basic Playwright script (load + assert CTA).
- build: add rollup visualizer plugin & commit report.
- docs: update README with performance budget.

## 8. Acceptance Criteria Examples
Hero Bright Background Migration:
- No dark (#161313) full-bleed block remains in hero root.
- Contrast ratio heading vs. background >= 4.5:1.
- Largest Contentful Paint <= 2.2s (desktop simulated fast 3G).  

Animated Counter:
- Starts from 0 only once when scrolled into viewport (≥ 50% visible).  
- Stops exactly at 50,000+ with locale formatting.  
- No frame jank (FPS stays ~60 in devtools performance).  

A/B Harness:
- Variant persists across reloads (localStorage key).  
- Event `variant_assignment` logged once per visitor.  
- CTA click event includes variant meta.  

Accessibility Pass:
- axe: 0 serious/critical issues.  
- Keyboard: Tab order logical, focus ring visible on all interactive elements.  
- Reduced motion: no parallax movement & no continuous pulse animations.  

## 9. Risk & Mitigation
| Risk | Impact | Mitigation |
|------|--------|------------|
| Video asset quá nặng | Tăng TTFB & LCP | Giới hạn 5MB, compress CRF 25, lazy load | 
| Motion gây say (vestibular) | Bounce rate tăng | Prefers-reduced-motion check + disable heavy layers |
| A/B logic phình bundle | Perf | Tối giản localStorage util, không thêm lib |
| Bundle phình do react-icons | Perf | Import chọn lọc icon path, tree-shake |
| Accessibility bỏ sót | Legal / UX | Chạy axe + manual keyboard test |

## 10. Tracking & Reporting
- Create `reports/` folder: `lighthouse-week1.md`, `lighthouse-week2.md`, `webvitals-log.md`.
- Add manual log of improvements: baseline → post optimization diffs.

## 11. Potential Directory Restructure (Mid Term)
```
src/
  components/
    hero/
      HeroSection.jsx
      AnimatedCounter.jsx
      MagneticButton.jsx
      FloatingParticles.jsx
    ui/
      Button.jsx
      Badge.jsx
      Card.jsx
    layout/
      Header.jsx
      Footer.jsx
      Layout.jsx
    feedback/
      FeedbackWidget.jsx
    seo/
      SEOHead.jsx
  hooks/
  utils/
  analytics/
  styles/
```

## 12. Next Immediate Step (Pick One To Start)
- Confirm lựa chọn nền sáng (#4 hoặc #7). Nếu không phản hồi → mặc định triển khai #4.

---
Khi chọn xong nền, sẽ tạo nhánh `feat/hero-bright-background` và áp dụng thay đổi kèm ghi chú trong phần đầu file `HeroSection.jsx`.
