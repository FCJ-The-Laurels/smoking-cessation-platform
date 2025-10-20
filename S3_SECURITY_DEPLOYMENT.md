# Hướng Dẫn Bảo Mật S3 cho Deploy Frontend

## Tổng Quan
Tài liệu này hướng dẫn thiết lập S3 bucket an toàn để deploy ứng dụng React frontend với AWS CloudFront.

## 1. Tạo S3 Bucket An Toàn

### 1.1. Tạo Bucket với AWS CLI
```bash
# Tạo bucket (thay YOUR_BUCKET_NAME bằng tên bucket của bạn)
aws s3 mb s3://YOUR_BUCKET_NAME --region us-east-1

# Bật versioning để backup tự động
aws s3api put-bucket-versioning \
  --bucket YOUR_BUCKET_NAME \
  --versioning-configuration Status=Enabled
```

### 1.2. Block Public Access (QUAN TRỌNG)
```bash
# Chặn tất cả public access - chỉ cho phép truy cập qua CloudFront
aws s3api put-public-access-block \
  --bucket YOUR_BUCKET_NAME \
  --public-access-block-configuration \
    "BlockPublicAcls=true,IgnorePublicAcls=true,BlockPublicPolicy=true,RestrictPublicBuckets=true"
```

**Giải thích:**
- `BlockPublicAcls`: Chặn tất cả ACL công khai mới
- `IgnorePublicAcls`: Bỏ qua ACL công khai hiện có
- `BlockPublicPolicy`: Chặn bucket policy công khai
- `RestrictPublicBuckets`: Hạn chế truy cập từ internet công cộng

### 1.3. Bật Server-Side Encryption
```bash
# Mã hóa tự động cho tất cả objects
aws s3api put-bucket-encryption \
  --bucket YOUR_BUCKET_NAME \
  --server-side-encryption-configuration '{
    "Rules": [{
      "ApplyServerSideEncryptionByDefault": {
        "SSEAlgorithm": "AES256"
      },
      "BucketKeyEnabled": true
    }]
  }'
```

### 1.4. Bật Logging
```bash
# Tạo bucket riêng cho logs
aws s3 mb s3://YOUR_BUCKET_NAME-logs --region us-east-1

# Cấu hình logging
aws s3api put-bucket-logging \
  --bucket YOUR_BUCKET_NAME \
  --bucket-logging-status '{
    "LoggingEnabled": {
      "TargetBucket": "YOUR_BUCKET_NAME-logs",
      "TargetPrefix": "access-logs/"
    }
  }'
```

## 2. Cấu Hình CloudFront Distribution

### 2.1. Tạo Origin Access Identity (OAI)
```bash
# Tạo OAI để CloudFront truy cập S3 một cách an toàn
aws cloudfront create-cloud-front-origin-access-identity \
  --cloud-front-origin-access-identity-config '{
    "CallerReference": "smoking-cessation-oai-'$(date +%s)'",
    "Comment": "OAI for smoking cessation platform"
  }'
```

Lưu lại `Id` và `S3CanonicalUserId` từ kết quả.

### 2.2. Bucket Policy Cho CloudFront
Tạo file `s3-bucket-policy.json`:
```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "AllowCloudFrontOAI",
      "Effect": "Allow",
      "Principal": {
        "AWS": "arn:aws:iam::cloudfront:user/CloudFront Origin Access Identity YOUR_OAI_ID"
      },
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::YOUR_BUCKET_NAME/*"
    },
    {
      "Sid": "DenyInsecureTransport",
      "Effect": "Deny",
      "Principal": "*",
      "Action": "s3:*",
      "Resource": [
        "arn:aws:s3:::YOUR_BUCKET_NAME",
        "arn:aws:s3:::YOUR_BUCKET_NAME/*"
      ],
      "Condition": {
        "Bool": {
          "aws:SecureTransport": "false"
        }
      }
    }
  ]
}
```

Áp dụng policy:
```bash
aws s3api put-bucket-policy \
  --bucket YOUR_BUCKET_NAME \
  --policy file://s3-bucket-policy.json
```

### 2.3. Tạo CloudFront Distribution
Tạo file `cloudfront-config.json`:
```json
{
  "CallerReference": "smoking-cessation-cf-'$(date +%s)'",
  "Comment": "Smoking Cessation Platform Distribution",
  "Enabled": true,
  "Origins": {
    "Quantity": 1,
    "Items": [
      {
        "Id": "S3-YOUR_BUCKET_NAME",
        "DomainName": "YOUR_BUCKET_NAME.s3.amazonaws.com",
        "S3OriginConfig": {
          "OriginAccessIdentity": "origin-access-identity/cloudfront/YOUR_OAI_ID"
        }
      }
    ]
  },
  "DefaultRootObject": "index.html",
  "DefaultCacheBehavior": {
    "TargetOriginId": "S3-YOUR_BUCKET_NAME",
    "ViewerProtocolPolicy": "redirect-to-https",
    "AllowedMethods": {
      "Quantity": 2,
      "Items": ["GET", "HEAD"],
      "CachedMethods": {
        "Quantity": 2,
        "Items": ["GET", "HEAD"]
      }
    },
    "Compress": true,
    "MinTTL": 0,
    "DefaultTTL": 86400,
    "MaxTTL": 31536000,
    "ForwardedValues": {
      "QueryString": false,
      "Cookies": {
        "Forward": "none"
      }
    }
  },
  "CustomErrorResponses": {
    "Quantity": 1,
    "Items": [
      {
        "ErrorCode": 403,
        "ResponsePagePath": "/index.html",
        "ResponseCode": "200",
        "ErrorCachingMinTTL": 300
      }
    ]
  },
  "ViewerCertificate": {
    "CloudFrontDefaultCertificate": true,
    "MinimumProtocolVersion": "TLSv1.2_2021"
  }
}
```

Tạo distribution:
```bash
aws cloudfront create-distribution --distribution-config file://cloudfront-config.json
```

## 3. CORS Configuration (Nếu Cần)

Tạo file `cors-config.json`:
```json
{
  "CORSRules": [
    {
      "AllowedOrigins": ["https://your-domain.com"],
      "AllowedMethods": ["GET", "HEAD"],
      "AllowedHeaders": ["*"],
      "MaxAgeSeconds": 3000
    }
  ]
}
```

Áp dụng CORS:
```bash
aws s3api put-bucket-cors \
  --bucket YOUR_BUCKET_NAME \
  --cors-configuration file://cors-config.json
```

## 4. Security Headers với CloudFront Functions

Tạo file `security-headers-function.js`:
```javascript
function handler(event) {
    var response = event.response;
    var headers = response.headers;

    // Security headers
    headers['strict-transport-security'] = {
        value: 'max-age=63072000; includeSubdomains; preload'
    };
    headers['content-security-policy'] = {
        value: "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; font-src 'self' data:; connect-src 'self' https://cognito-idp.us-east-1.amazonaws.com https://*.amazonaws.com"
    };
    headers['x-content-type-options'] = {
        value: 'nosniff'
    };
    headers['x-frame-options'] = {
        value: 'DENY'
    };
    headers['x-xss-protection'] = {
        value: '1; mode=block'
    };
    headers['referrer-policy'] = {
        value: 'strict-origin-when-cross-origin'
    };
    headers['permissions-policy'] = {
        value: 'geolocation=(), microphone=(), camera=()'
    };

    return response;
}
```

## 5. IAM User/Role cho Deployment

### 5.1. Tạo IAM Policy cho CI/CD
Tạo file `deploy-policy.json`:
```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "S3DeployAccess",
      "Effect": "Allow",
      "Action": [
        "s3:PutObject",
        "s3:GetObject",
        "s3:DeleteObject",
        "s3:ListBucket"
      ],
      "Resource": [
        "arn:aws:s3:::YOUR_BUCKET_NAME",
        "arn:aws:s3:::YOUR_BUCKET_NAME/*"
      ]
    },
    {
      "Sid": "CloudFrontInvalidation",
      "Effect": "Allow",
      "Action": [
        "cloudfront:CreateInvalidation",
        "cloudfront:GetInvalidation",
        "cloudfront:ListInvalidations"
      ],
      "Resource": "arn:aws:cloudfront::YOUR_ACCOUNT_ID:distribution/YOUR_DISTRIBUTION_ID"
    }
  ]
}
```

Tạo policy:
```bash
aws iam create-policy \
  --policy-name SmokingCessationDeployPolicy \
  --policy-document file://deploy-policy.json
```

### 5.2. Tạo IAM User cho Deployment
```bash
# Tạo user
aws iam create-user --user-name smoking-cessation-deploy

# Gắn policy
aws iam attach-user-policy \
  --user-name smoking-cessation-deploy \
  --policy-arn arn:aws:iam::YOUR_ACCOUNT_ID:policy/SmokingCessationDeployPolicy

# Tạo access key (LƯU GIỮ AN TOÀN!)
aws iam create-access-key --user-name smoking-cessation-deploy
```

## 6. Script Deploy An Toàn

Tạo file `deploy.sh`:
```bash
#!/bin/bash

set -e  # Exit on error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Configuration
BUCKET_NAME="YOUR_BUCKET_NAME"
DISTRIBUTION_ID="YOUR_DISTRIBUTION_ID"
BUILD_DIR="./dist"

echo -e "${YELLOW}Starting secure deployment...${NC}"

# 1. Build the application
echo -e "${YELLOW}Building application...${NC}"
npm run build

# 2. Verify build directory exists
if [ ! -d "$BUILD_DIR" ]; then
    echo -e "${RED}Error: Build directory not found!${NC}"
    exit 1
fi

# 3. Sync files to S3 with proper cache control
echo -e "${YELLOW}Uploading to S3...${NC}"

# Upload HTML files (no cache)
aws s3 sync $BUILD_DIR s3://$BUCKET_NAME/ \
  --exclude "*" \
  --include "*.html" \
  --cache-control "no-cache, no-store, must-revalidate" \
  --metadata-directive REPLACE \
  --acl private

# Upload JS/CSS files (long cache with hash)
aws s3 sync $BUILD_DIR s3://$BUCKET_NAME/ \
  --exclude "*.html" \
  --include "*.js" \
  --include "*.css" \
  --cache-control "public, max-age=31536000, immutable" \
  --metadata-directive REPLACE \
  --acl private

# Upload other static files
aws s3 sync $BUILD_DIR s3://$BUCKET_NAME/ \
  --exclude "*.html" \
  --exclude "*.js" \
  --exclude "*.css" \
  --cache-control "public, max-age=86400" \
  --metadata-directive REPLACE \
  --acl private

# 4. Create CloudFront invalidation
echo -e "${YELLOW}Invalidating CloudFront cache...${NC}"
INVALIDATION_ID=$(aws cloudfront create-invalidation \
  --distribution-id $DISTRIBUTION_ID \
  --paths "/*" \
  --query 'Invalidation.Id' \
  --output text)

echo -e "${GREEN}Invalidation created: $INVALIDATION_ID${NC}"

# 5. Wait for invalidation to complete (optional)
echo -e "${YELLOW}Waiting for invalidation to complete...${NC}"
aws cloudfront wait invalidation-completed \
  --distribution-id $DISTRIBUTION_ID \
  --id $INVALIDATION_ID

echo -e "${GREEN}Deployment completed successfully!${NC}"
echo -e "${GREEN}Your site is now live at: https://YOUR_DISTRIBUTION_DOMAIN${NC}"
```

Cấp quyền thực thi:
```bash
chmod +x deploy.sh
```

## 7. Environment Variables An Toàn

### 7.1. Cập nhật .env.example
```env
# AWS Configuration (KHÔNG BAO GỜ COMMIT .env VÀO GIT)
AWS_ACCESS_KEY_ID=your_access_key
AWS_SECRET_ACCESS_KEY=your_secret_key
AWS_REGION=us-east-1

# S3 & CloudFront
S3_BUCKET_NAME=your-bucket-name
CLOUDFRONT_DISTRIBUTION_ID=your-distribution-id

# Cognito (Public - OK để commit)
VITE_COGNITO_USER_POOL_ID=your_pool_id
VITE_COGNITO_CLIENT_ID=your_client_id
VITE_COGNITO_REGION=us-east-1
```

### 7.2. Cập nhật .gitignore
Đảm bảo file `.gitignore` chứa:
```
.env
.env.local
.env.production
.env.development
*.pem
*.key
s3-bucket-policy.json
cloudfront-config.json
deploy-policy.json
```

## 8. GitHub Actions Workflow (Tùy Chọn)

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
          VITE_COGNITO_REGION: ${{ secrets.VITE_COGNITO_REGION }}

      - name: Configure AWS Credentials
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
            --exclude "*.html" \
            --acl private

          aws s3 sync ./dist s3://${{ secrets.S3_BUCKET_NAME }}/ \
            --exclude "*" \
            --include "*.html" \
            --cache-control "no-cache, no-store, must-revalidate" \
            --acl private

      - name: Invalidate CloudFront
        run: |
          aws cloudfront create-invalidation \
            --distribution-id ${{ secrets.CLOUDFRONT_DISTRIBUTION_ID }} \
            --paths "/*"
```

**Secrets cần thêm vào GitHub:**
- `AWS_ACCESS_KEY_ID`
- `AWS_SECRET_ACCESS_KEY`
- `S3_BUCKET_NAME`
- `CLOUDFRONT_DISTRIBUTION_ID`
- `VITE_COGNITO_USER_POOL_ID`
- `VITE_COGNITO_CLIENT_ID`
- `VITE_COGNITO_REGION`

## 9. Checklist Bảo Mật

### Trước Deploy:
- [ ] Block Public Access đã bật
- [ ] Encryption đã bật (AES256 hoặc KMS)
- [ ] Versioning đã bật
- [ ] Logging đã cấu hình
- [ ] CloudFront OAI đã tạo
- [ ] Bucket policy chỉ cho phép CloudFront
- [ ] HTTPS only (redirect-to-https)
- [ ] Security headers đã cấu hình
- [ ] .env KHÔNG được commit vào Git
- [ ] IAM permissions tối thiểu (least privilege)

### Sau Deploy:
- [ ] Test HTTPS hoạt động
- [ ] Test all security headers
- [ ] Verify S3 bucket không thể truy cập trực tiếp
- [ ] Test CloudFront caching
- [ ] Review CloudWatch logs
- [ ] Setup billing alerts

## 10. Monitoring và Alerts

### 10.1. CloudWatch Alarms
```bash
# Alert khi có quá nhiều 4xx errors
aws cloudwatch put-metric-alarm \
  --alarm-name smoking-cessation-high-4xx \
  --alarm-description "Alert when 4xx errors exceed threshold" \
  --metric-name 4xxErrorRate \
  --namespace AWS/CloudFront \
  --statistic Average \
  --period 300 \
  --threshold 5 \
  --comparison-operator GreaterThanThreshold \
  --evaluation-periods 2
```

### 10.2. Cost Monitoring
```bash
# Set up budget alert
aws budgets create-budget \
  --account-id YOUR_ACCOUNT_ID \
  --budget file://budget-config.json
```

## 11. Troubleshooting

### Lỗi 403 Forbidden
- Kiểm tra OAI đã được cấu hình đúng
- Verify bucket policy
- Check CloudFront distribution settings

### Lỗi không load được static files
- Kiểm tra CORS configuration
- Verify cache control headers
- Check CloudFront invalidation

### Lỗi Authentication
- Kiểm tra Cognito domain trong CSP header
- Verify CORS cho Cognito endpoints

## 12. Best Practices

1. **Không bao giờ** public S3 bucket
2. **Luôn** sử dụng CloudFront
3. **Luôn** bật HTTPS
4. **Luôn** encrypt data at rest
5. **Luôn** enable logging và monitoring
6. **Tách biệt** môi trường dev/staging/prod
7. **Sử dụng** IAM roles thay vì access keys khi có thể
8. **Review** security policies định kỳ
9. **Backup** với versioning
10. **Test** security headers với tools như securityheaders.com

## Tài Liệu Tham Khảo

- [AWS S3 Security Best Practices](https://docs.aws.amazon.com/AmazonS3/latest/userguide/security-best-practices.html)
- [CloudFront Security](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/security.html)
- [OWASP Secure Headers](https://owasp.org/www-project-secure-headers/)
