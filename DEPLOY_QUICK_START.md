# 🚀 Deploy Quick Start - LeafLungs Frontend

## ⚡ Deploy Nhanh Trong 3 Bước

### 1️⃣ Cấu Hình Lần Đầu (Chỉ 1 Lần)

Tạo file `.env`:
```env
S3_BUCKET_NAME=leaflungs-frontend
CLOUDFRONT_DISTRIBUTION_ID=E18BV8E64DHXSB
AWS_REGION=us-east-1
```

### 2️⃣ Cấp Quyền Script (Linux/Mac - Chỉ 1 Lần)

```bash
chmod +x deploy.sh
```

### 3️⃣ Deploy

**Git Bash / Linux / Mac:**
```bash
./deploy.sh
```

**Windows PowerShell:**
```powershell
.\deploy.ps1
```

**NPM Script:**
```bash
npm run deploy        # Linux/Mac/Git Bash
npm run deploy:win    # Windows PowerShell
```

---

## 📋 Các Lệnh Hữu Ích

### Build Local
```bash
npm run build
```

### Preview Build
```bash
npm run preview
```

### Check AWS Configuration
```bash
aws sts get-caller-identity
aws s3 ls s3://leaflungs-frontend/
```

### Manual Sync (Không Khuyến Nghị)
```bash
# Build
npm run build

# Sync
aws s3 sync ./dist s3://leaflungs-frontend/ --delete

# Invalidate
aws cloudfront create-invalidation --distribution-id E18BV8E64DHXSB --paths "/*"
```

---

## 🔗 URLs

**Website:** https://d11s5gla2u1vnx.cloudfront.net

**S3 Console:** https://s3.console.aws.amazon.com/s3/buckets/leaflungs-frontend

**CloudFront Console:** https://console.aws.amazon.com/cloudfront/v3/home#/distributions/E18BV8E64DHXSB

---

## 🛡️ Bảo Mật Đã Cấu Hình

✅ S3 Block Public Access
✅ S3 Encryption (AES256)
✅ S3 Versioning
✅ S3 Logging → leaflungs-frontend-logs
✅ CloudFront OAI (Origin Access Identity)
✅ HTTPS Only
✅ AWS WAF - DDoS Protection
✅ Rate Limiting: 2000 requests/5min
✅ SQL Injection Protection
✅ XSS Protection

---

## 🆘 Lỗi Thường Gặp

### "aws: command not found"
```bash
# Cài AWS CLI
# Windows: https://awscli.amazonaws.com/AWSCLIV2.msi
# Mac: brew install awscli
```

### "Unable to locate credentials"
```bash
aws configure
# Nhập Access Key và Secret Key
```

### "Access Denied"
Kiểm tra IAM user có quyền S3 và CloudFront.

### Website không update
```bash
# Hard refresh: Ctrl + F5 (Windows) / Cmd + Shift + R (Mac)
# Hoặc clear cache browser
```

---

## 📖 Xem Chi Tiết

Đọc [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) để biết thêm chi tiết.

---

**Happy Deploying! 🎉**
