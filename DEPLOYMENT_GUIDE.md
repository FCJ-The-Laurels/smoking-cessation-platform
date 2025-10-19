# 🚀 Hướng Dẫn Deploy LeafLungs Frontend

## 📋 Mục Lục
1. [Chuẩn Bị](#chuẩn-bị)
2. [Cấu Hình](#cấu-hình)
3. [Deploy Lần Đầu](#deploy-lần-đầu)
4. [Deploy Thường Xuyên](#deploy-thường-xuyên)
5. [Troubleshooting](#troubleshooting)

---

## 1. Chuẩn Bị

### Yêu Cầu Hệ Thống
- ✅ Node.js 18+ và npm
- ✅ AWS CLI đã cài đặt và cấu hình
- ✅ Git Bash (Windows) hoặc Terminal (Mac/Linux)
- ✅ Quyền truy cập AWS (IAM user với quyền S3 và CloudFront)

### Kiểm Tra AWS CLI
```bash
# Kiểm tra AWS CLI đã cài chưa
aws --version

# Kiểm tra credentials
aws sts get-caller-identity

# Kết quả sẽ hiển thị Account ID và User
```

---

## 2. Cấu Hình

### Bước 1: Tạo File .env

Tạo file `.env` trong thư mục gốc với nội dung:

```env
# AWS Configuration
S3_BUCKET_NAME=leaflungs-frontend
CLOUDFRONT_DISTRIBUTION_ID=E18BV8E64DHXSB
AWS_REGION=us-east-1

# Cognito (đã có sẵn từ trước)
VITE_COGNITO_USER_POOL_ID=your_pool_id
VITE_COGNITO_CLIENT_ID=your_client_id
VITE_COGNITO_REGION=us-east-1
```

**⚠️ LƯU Ý:** File `.env` đã được thêm vào `.gitignore` - KHÔNG commit lên Git!

### Bước 2: Cấp Quyền Cho Scripts (Linux/Mac)

```bash
chmod +x deploy.sh
```

**Windows:** Không cần bước này, dùng PowerShell script.

---

## 3. Deploy Lần Đầu

### Phương Pháp 1: Dùng Bash Script (Khuyến nghị)

**Git Bash (Windows) / Terminal (Mac/Linux):**

```bash
./deploy.sh
```

**Quá trình:**
1. ✅ Load environment variables
2. ✅ Clean old build
3. ✅ Build ứng dụng React
4. ✅ Sync files lên S3 với cache control tối ưu
5. ✅ Invalidate CloudFront cache
6. ✅ Hiển thị URL website

**Output mẫu:**
```
╔══════════════════════════════════════════════════╗
║     LeafLungs Frontend Deployment Script        ║
╚══════════════════════════════════════════════════╝

Configuration:
  S3 Bucket: leaflungs-frontend
  Region: us-east-1
  CloudFront: E18BV8E64DHXSB

Continue with deployment? [y/N]: y

[1/6] Loading environment variables...
✓ Environment variables loaded

[2/6] Cleaning old build...
✓ Old build cleaned

[3/6] Building application...
✓ Build completed: 45 files

[4/6] Syncing files to S3...
  Total size: 2.5M
  → Uploading HTML files (no cache)...
  → Uploading JS/CSS files (1 year cache)...
  → Uploading images (30 days cache)...
✓ All files synced to S3

[5/6] Verifying deployment...
✓ Files in S3 bucket: 45

[6/6] Invalidating CloudFront cache...
✓ Invalidation created: I2EXAMPLE12345
✓ Cache invalidation completed

╔══════════════════════════════════════════════════╗
║        🎉 DEPLOYMENT SUCCESSFUL! 🎉              ║
╚══════════════════════════════════════════════════╝

Your website is live at:
https://d11s5gla2u1vnx.cloudfront.net
```

---

### Phương Pháp 2: Dùng PowerShell (Windows)

```powershell
.\deploy.ps1
```

**Tùy chọn:**
```powershell
# Bỏ qua xác nhận
.\deploy.ps1 -SkipConfirm

# Không build lại (dùng build cũ)
.\deploy.ps1 -NoBuild

# Kết hợp
.\deploy.ps1 -SkipConfirm -NoBuild
```

---

### Phương Pháp 3: Dùng NPM Scripts

```bash
# Linux/Mac/Git Bash
npm run deploy

# Windows PowerShell
npm run deploy:win
```

---

## 4. Deploy Thường Xuyên

Sau lần đầu, mỗi khi cập nhật code:

### Quy Trình Nhanh

```bash
# 1. Commit code (tùy chọn)
git add .
git commit -m "Update feature XYZ"

# 2. Deploy
./deploy.sh
# hoặc
npm run deploy
```

### Deploy Nhanh Không Hỏi

```bash
# Bash (Git Bash/Linux/Mac)
echo "y" | ./deploy.sh

# PowerShell
.\deploy.ps1 -SkipConfirm
```

---

## 5. Chi Tiết Cache Control

Script tự động thiết lập cache tối ưu cho từng loại file:

| Loại File | Cache Control | Lý Do |
|-----------|---------------|-------|
| **HTML** (`*.html`) | `no-cache, no-store, must-revalidate` | Luôn lấy phiên bản mới nhất |
| **JS/CSS** (`*.js`, `*.css`) | `public, max-age=31536000, immutable` | Cache 1 năm (có hash trong tên) |
| **Images** (`*.png`, `*.jpg`, etc.) | `public, max-age=2592000` | Cache 30 ngày |
| **Fonts** (`*.woff`, `*.woff2`, etc.) | `public, max-age=31536000, immutable` | Cache 1 năm |
| **Other files** | `public, max-age=86400` | Cache 1 ngày |

**Tại sao JS/CSS cache 1 năm?**
- Vite build tự động thêm hash vào tên file: `main.abc123.js`
- Khi code thay đổi → hash thay đổi → file mới
- File cũ không được load nữa → An toàn cache lâu

---

## 6. CloudFront Invalidation

### Tự Động (Trong Script)
Script tự động invalidate cache sau mỗi lần deploy.

### Thủ Công
```bash
# Invalidate tất cả files
aws cloudfront create-invalidation \
  --distribution-id E18BV8E64DHXSB \
  --paths "/*"

# Invalidate file cụ thể
aws cloudfront create-invalidation \
  --distribution-id E18BV8E64DHXSB \
  --paths "/index.html" "/assets/main.*.js"
```

### Kiểm Tra Trạng Thái Invalidation
```bash
# List invalidations
aws cloudfront list-invalidations \
  --distribution-id E18BV8E64DHXSB

# Chi tiết invalidation
aws cloudfront get-invalidation \
  --distribution-id E18BV8E64DHXSB \
  --id I2EXAMPLE12345
```

---

## 7. Troubleshooting

### Lỗi: "aws: command not found"

**Nguyên nhân:** AWS CLI chưa cài đặt

**Giải pháp:**
```bash
# Windows (PowerShell với Admin)
msiexec.exe /i https://awscli.amazonaws.com/AWSCLIV2.msi

# Mac
brew install awscli

# Linux
curl "https://awscli.amazonaws.com/awscli-exe-linux-x86_64.zip" -o "awscliv2.zip"
unzip awscliv2.zip
sudo ./aws/install
```

---

### Lỗi: "Unable to locate credentials"

**Nguyên nhân:** AWS credentials chưa cấu hình

**Giải pháp:**
```bash
aws configure

# Nhập:
# AWS Access Key ID: YOUR_ACCESS_KEY
# AWS Secret Access Key: YOUR_SECRET_KEY
# Default region: us-east-1
# Default output format: json
```

---

### Lỗi: "Access Denied" khi upload S3

**Nguyên nhân:** IAM user không có quyền

**Giải pháp:** Thêm policy cho IAM user:
```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "s3:PutObject",
        "s3:GetObject",
        "s3:DeleteObject",
        "s3:ListBucket"
      ],
      "Resource": [
        "arn:aws:s3:::leaflungs-frontend",
        "arn:aws:s3:::leaflungs-frontend/*"
      ]
    },
    {
      "Effect": "Allow",
      "Action": [
        "cloudfront:CreateInvalidation",
        "cloudfront:GetInvalidation",
        "cloudfront:ListInvalidations"
      ],
      "Resource": "arn:aws:cloudfront::*:distribution/E18BV8E64DHXSB"
    }
  ]
}
```

---

### Lỗi: Build failed

**Nguyên nhân:** Lỗi trong code hoặc dependencies

**Giải pháp:**
```bash
# 1. Xóa node_modules và cài lại
rm -rf node_modules package-lock.json
npm install

# 2. Test build local
npm run build

# 3. Kiểm tra lỗi trong console
```

---

### Website không cập nhật sau deploy

**Nguyên nhân:** Cache trình duyệt

**Giải pháp:**
```bash
# 1. Hard refresh browser
# Chrome/Firefox: Ctrl + F5 (Windows) / Cmd + Shift + R (Mac)

# 2. Clear browser cache

# 3. Test ở chế độ Incognito/Private

# 4. Kiểm tra CloudFront invalidation đã hoàn thành chưa
aws cloudfront get-invalidation \
  --distribution-id E18BV8E64DHXSB \
  --id YOUR_INVALIDATION_ID
```

---

### Lỗi: "The specified bucket does not exist"

**Nguyên nhân:** Sai tên bucket trong `.env`

**Giải pháp:**
```bash
# 1. Kiểm tra bucket có tồn tại không
aws s3 ls

# 2. Cập nhật .env với tên bucket đúng
S3_BUCKET_NAME=leaflungs-frontend

# 3. Deploy lại
```

---

## 8. Tips & Best Practices

### 🎯 Kiểm Tra Trước Khi Deploy

```bash
# 1. Test local trước
npm run dev

# 2. Build và preview
npm run build
npm run preview

# 3. Kiểm tra không có lỗi ESLint
npm run lint

# 4. Deploy
./deploy.sh
```

### 🚀 Deploy Nhanh

Tạo alias trong `~/.bashrc` hoặc `~/.zshrc`:

```bash
alias deploy-leaflungs='cd /path/to/project && ./deploy.sh'
```

Sau đó chỉ cần gõ:
```bash
deploy-leaflungs
```

### 📊 Theo Dõi Chi Phí

```bash
# Xem cost breakdown
aws ce get-cost-and-usage \
  --time-period Start=2025-10-01,End=2025-10-31 \
  --granularity MONTHLY \
  --metrics BlendedCost \
  --group-by Type=SERVICE
```

### 🔍 Debugging

```bash
# 1. Xem logs S3 (nếu đã bật logging)
aws s3 ls s3://leaflungs-frontend-logs/access-logs/

# 2. Download log file
aws s3 cp s3://leaflungs-frontend-logs/access-logs/2025-10-18-12-00-00-ABC s3-access.log

# 3. Phân tích log
grep "GET" s3-access.log | head -20
```

---

## 9. Rollback (Quay Lại Phiên Bản Cũ)

### Nếu Có Git

```bash
# 1. Quay lại commit cũ
git checkout COMMIT_HASH

# 2. Deploy lại
./deploy.sh

# 3. Quay về main
git checkout main
```

### Nếu Có S3 Versioning

```bash
# 1. List versions của file
aws s3api list-object-versions \
  --bucket leaflungs-frontend \
  --prefix index.html

# 2. Restore version cũ
aws s3api copy-object \
  --bucket leaflungs-frontend \
  --copy-source leaflungs-frontend/index.html?versionId=VERSION_ID \
  --key index.html

# 3. Invalidate CloudFront
aws cloudfront create-invalidation \
  --distribution-id E18BV8E64DHXSB \
  --paths "/*"
```

---

## 10. CI/CD với GitHub Actions (Tùy Chọn)

Tạo file `.github/workflows/deploy.yml`:

```yaml
name: Deploy to S3

on:
  push:
    branches:
      - main

jobs:
  deploy:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Build
        run: npm run build
        env:
          VITE_COGNITO_USER_POOL_ID: ${{ secrets.VITE_COGNITO_USER_POOL_ID }}
          VITE_COGNITO_CLIENT_ID: ${{ secrets.VITE_COGNITO_CLIENT_ID }}
          VITE_COGNITO_REGION: us-east-1

      - name: Configure AWS
        uses: aws-actions/configure-aws-credentials@v2
        with:
          aws-access-key-id: ${{ secrets.AWS_ACCESS_KEY_ID }}
          aws-secret-access-key: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
          aws-region: us-east-1

      - name: Deploy to S3
        run: |
          aws s3 sync ./dist s3://${{ secrets.S3_BUCKET_NAME }}/ \
            --delete \
            --cache-control "public, max-age=31536000" \
            --exclude "*.html"

          aws s3 sync ./dist s3://${{ secrets.S3_BUCKET_NAME }}/ \
            --exclude "*" \
            --include "*.html" \
            --cache-control "no-cache, no-store, must-revalidate"

      - name: Invalidate CloudFront
        run: |
          aws cloudfront create-invalidation \
            --distribution-id ${{ secrets.CLOUDFRONT_DISTRIBUTION_ID }} \
            --paths "/*"
```

**GitHub Secrets cần thêm:**
- `AWS_ACCESS_KEY_ID`
- `AWS_SECRET_ACCESS_KEY`
- `S3_BUCKET_NAME`
- `CLOUDFRONT_DISTRIBUTION_ID`
- `VITE_COGNITO_USER_POOL_ID`
- `VITE_COGNITO_CLIENT_ID`

---

## 📞 Hỗ Trợ

Nếu gặp vấn đề:

1. Kiểm tra [Troubleshooting](#troubleshooting)
2. Xem AWS CloudWatch logs
3. Kiểm tra S3 access logs
4. Contact DevOps team

---

## 🎉 Chúc Mừng!

Bạn đã sẵn sàng deploy LeafLungs Frontend lên AWS S3 + CloudFront!

**Website URL:** https://d11s5gla2u1vnx.cloudfront.net

Happy deploying! 🚀
