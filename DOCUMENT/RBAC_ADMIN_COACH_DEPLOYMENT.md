# RBAC System - Admin & Coach Management Deployment Guide

## Tổng quan

Hệ thống phân quyền (RBAC) sử dụng **AWS Cognito Groups** để quản lý roles:
- **admin**: Có toàn quyền quản lý hệ thống, bao gồm thêm/xóa coaches
- **coach**: Có quyền quản lý users, xem dashboard riêng
- **customer**: User thông thường, tự động được assign khi đăng ký

## Kiến trúc

```
┌─────────────────┐
│   Frontend      │
│  (React + AWS   │
│    Amplify)     │
└────────┬────────┘
         │ JWT Token (với cognito:groups claim)
         │
         v
┌─────────────────────────────────────┐
│      API Gateway (REST API)         │
│   - Cognito Authorizer              │
│   - CORS Enabled                    │
└────────┬────────────────────────────┘
         │
         v
┌─────────────────────────────────────┐
│   Lambda: AdminManageCoachesFunction│
│   - Verify admin role               │
│   - AdminAddUserToGroup             │
│   - AdminRemoveUserFromGroup        │
│   - ListUsersInGroup                │
└────────┬────────────────────────────┘
         │
         v
┌─────────────────────────────────────┐
│      AWS Cognito User Pool          │
│   - Groups: admin, coach, customer  │
│   - Users với group memberships     │
└─────────────────────────────────────┘
```

## Luồng hoạt động

### 1. User đăng ký mới
1. User đăng ký qua Cognito
2. Confirm email
3. **Lambda Post Confirmation Trigger** tự động assign vào **customer group**
4. User login và nhận JWT token với `cognito:groups: ["customer"]`

### 2. Admin thêm Coach
1. Admin login, nhận JWT token với `cognito:groups: ["admin"]`
2. Admin mở Admin Dashboard > Tab "Quản lý Coaches"
3. Click "Thêm Coach", nhập email user
4. Frontend gọi **API Gateway** `/admin/coaches` (POST)
5. API Gateway verify JWT token qua **Cognito Authorizer**
6. **Lambda function** check user có trong admin group
7. Lambda gọi Cognito `AdminAddUserToGroup` để assign user vào coach group
8. User được thêm vào coach group, lần login sau sẽ có `cognito:groups: ["coach", "customer"]`

### 3. Coach truy cập Dashboard
1. Coach login, nhận JWT với `cognito:groups: ["coach", "customer"]`
2. Frontend kiểm tra groups trong JWT
3. Hiển thị **Coach Dashboard** với các chức năng quản lý users

## Deployment Steps

### Bước 1: Deploy Lambda Post Confirmation (Auto-assign customer group)

```powershell
cd lambda/cognito-triggers

# Install dependencies
npm install

# Deploy Lambda
.\deploy-lambda.ps1 `
  -Region "ap-southeast-1" `
  -UserPoolId "ap-southeast-1_hzot4OSdv" `
  -UserServiceUrl "https://your-backend-api.com" `
  -UserServiceApiKey "your-api-key"
```

**Kết quả:**
- Lambda function `CognitoPostConfirmationTrigger` được tạo
- Tự động assign user mới vào group "customer"
- Được trigger bởi Cognito Post Confirmation event

### Bước 2: Tạo Cognito Groups (nếu chưa có)

```powershell
$userPoolId = "ap-southeast-1_hzot4OSdv"
$region = "ap-southeast-1"

# Tạo admin group
aws cognito-idp create-group `
  --user-pool-id $userPoolId `
  --group-name "admin" `
  --description "Administrators with full access" `
  --precedence 1 `
  --region $region

# Tạo coach group
aws cognito-idp create-group `
  --user-pool-id $userPoolId `
  --group-name "coach" `
  --description "Coaches who can manage users" `
  --precedence 2 `
  --region $region

# Tạo customer group
aws cognito-idp create-group `
  --user-pool-id $userPoolId `
  --group-name "customer" `
  --description "Regular users" `
  --precedence 3 `
  --region $region
```

**Precedence** (số nhỏ hơn = priority cao hơn):
- admin: 1 (highest)
- coach: 2
- customer: 3 (lowest)

### Bước 3: Assign admin user thủ công

```powershell
# Thêm user vào admin group
aws cognito-idp admin-add-user-to-group `
  --user-pool-id "ap-southeast-1_hzot4OSdv" `
  --username "your-admin-email@example.com" `
  --group-name "admin" `
  --region "ap-southeast-1"
```

### Bước 4: Deploy Lambda Admin Operations

```powershell
cd lambda/admin-operations

# Install dependencies
npm install --production

# Deploy Lambda
.\deploy-lambda.ps1 `
  -Region "ap-southeast-1" `
  -UserPoolId "ap-southeast-1_hzot4OSdv"
```

**Kết quả:**
- Lambda function `AdminManageCoachesFunction` được tạo
- IAM Role với quyền Cognito admin operations
- Lambda có các endpoints:
  - GET /admin/coaches - List coaches
  - POST /admin/coaches - Assign coach
  - DELETE /admin/coaches - Remove coach
  - GET /admin/users - List all users

### Bước 5: Setup API Gateway

#### Option 1: Sử dụng script tự động (Khuyến nghị)

```powershell
cd lambda/admin-operations

# Run setup script
.\setup-api-gateway.ps1 `
  -ApiGatewayId "v7agf76rrh" `
  -Region "ap-southeast-1" `
  -UserPoolId "ap-southeast-1_hzot4OSdv"
```

**Script sẽ tự động:**
1. Tạo Cognito Authorizer
2. Tạo resources (/admin, /admin/coaches, /admin/users)
3. Tạo methods (GET, POST, DELETE) với Lambda integration
4. Enable CORS
5. Grant Lambda permissions
6. Deploy API

**Kết quả:**
```
API Gateway Endpoint:
https://v7agf76rrh.execute-api.ap-southeast-1.amazonaws.com/prod

Endpoints:
  GET    /admin/coaches  - List coaches
  POST   /admin/coaches  - Assign coach
  DELETE /admin/coaches  - Remove coach
  GET    /admin/users    - List all users
```

#### Option 2: Setup thủ công

Xem file `lambda/admin-operations/API_GATEWAY_SETUP.md` để biết chi tiết.

### Bước 6: Cập nhật Frontend Environment Variables

Tạo file `.env.local` hoặc cập nhật `.env`:

```bash
# Cognito Configuration
VITE_COGNITO_USER_POOL_ID=ap-southeast-1_hzot4OSdv
VITE_COGNITO_CLIENT_ID=your-client-id
VITE_COGNITO_REGION=ap-southeast-1

# Admin API Gateway Endpoint
VITE_ADMIN_API_URL=https://v7agf76rrh.execute-api.ap-southeast-1.amazonaws.com/prod

# Backend API (nếu có)
VITE_API_BASE_URL=https://your-backend-api.com/api

# File Upload Lambda
VITE_FILE_UPLOAD_ENDPOINT=https://your-api-gateway-endpoint/upload
```

### Bước 7: Test hệ thống

#### Test 1: User mới tự động vào customer group

```powershell
# 1. Đăng ký user mới
# 2. Confirm email
# 3. Login
# 4. Check JWT token:

# Trong browser console (sau khi login):
const session = await Auth.currentSession();
const token = session.getIdToken().getJwtToken();
console.log(JSON.parse(atob(token.split('.')[1])));

# Expected output:
{
  "cognito:groups": ["customer"],
  "email": "newuser@example.com",
  ...
}
```

#### Test 2: Admin thêm coach

```powershell
# 1. Login với admin account
# 2. Vào Admin Dashboard > Tab "Quản lý Coaches"
# 3. Click "Thêm Coach"
# 4. Nhập email user (đã đăng ký)
# 5. Submit

# Expected: Success message, coach xuất hiện trong danh sách
```

#### Test 3: Coach truy cập dashboard

```powershell
# 1. User vừa được thêm vào coach group logout
# 2. Login lại
# 3. Check JWT token - should have ["coach", "customer"]
# 4. Header hiển thị "Coach Dashboard" link
# 5. Truy cập /coach - thành công
```

#### Test 4: API Gateway với curl

```bash
# Get JWT token từ browser console
TOKEN="your-jwt-token-here"
API_URL="https://v7agf76rrh.execute-api.ap-southeast-1.amazonaws.com/prod"

# List coaches
curl -X GET "$API_URL/admin/coaches" \
  -H "Authorization: Bearer $TOKEN"

# Assign coach
curl -X POST "$API_URL/admin/coaches" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com"}'

# Remove coach
curl -X DELETE "$API_URL/admin/coaches" \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"email":"user@example.com"}'
```

## Troubleshooting

### Lỗi 403 Unauthorized khi gọi API

**Nguyên nhân:**
- JWT token không hợp lệ
- User không thuộc admin group
- Cognito Authorizer chưa đúng

**Giải pháp:**
```powershell
# 1. Verify user trong admin group
aws cognito-idp admin-list-groups-for-user `
  --user-pool-id "ap-southeast-1_hzot4OSdv" `
  --username "admin@example.com" `
  --region "ap-southeast-1"

# 2. Check API Gateway Authorizer
aws apigateway get-authorizers `
  --rest-api-id "v7agf76rrh" `
  --region "ap-southeast-1"
```

### Lambda timeout khi assign coach

**Nguyên nhân:**
- Lambda không có quyền Cognito operations
- User Pool ID sai

**Giải pháp:**
```powershell
# Check Lambda environment variables
aws lambda get-function-configuration `
  --function-name "AdminManageCoachesFunction" `
  --region "ap-southeast-1" `
  --query 'Environment.Variables'

# Check Lambda IAM role permissions
aws iam get-role-policy `
  --role-name "AdminOperationsLambdaRole" `
  --policy-name "CognitoAdminOperations"
```

### CORS error khi frontend gọi API

**Nguyên nhân:**
- OPTIONS method chưa được setup
- CORS headers thiếu

**Giải pháp:**
```powershell
# Re-run setup-api-gateway.ps1 để fix CORS
.\setup-api-gateway.ps1 `
  -ApiGatewayId "v7agf76rrh" `
  -Region "ap-southeast-1" `
  -UserPoolId "ap-southeast-1_hzot4OSdv"
```

### User mới không tự động vào customer group

**Nguyên nhân:**
- Lambda Post Confirmation chưa được trigger
- Lambda không có quyền AdminAddUserToGroup

**Giải pháp:**
```powershell
# 1. Check Cognito trigger configuration
aws cognito-idp describe-user-pool `
  --user-pool-id "ap-southeast-1_hzot4OSdv" `
  --region "ap-southeast-1" `
  --query 'UserPool.LambdaConfig'

# 2. Check Lambda logs
aws logs tail /aws/lambda/CognitoPostConfirmationTrigger --follow

# 3. Verify Lambda có quyền
aws iam get-role-policy `
  --role-name "CognitoPostConfirmationLambdaRole" `
  --policy-name "CognitoGroupManagement"
```

## Monitoring & Logs

### CloudWatch Logs

```powershell
# Lambda Post Confirmation logs
aws logs tail /aws/lambda/CognitoPostConfirmationTrigger --follow

# Lambda Admin Operations logs
aws logs tail /aws/lambda/AdminManageCoachesFunction --follow

# API Gateway logs (nếu enabled)
aws logs tail /aws/apigateway/v7agf76rrh/prod --follow
```

### Metrics

Theo dõi trong CloudWatch Console:
- Lambda invocation count
- Lambda errors
- API Gateway 4xx/5xx errors
- API Gateway latency

## Security Best Practices

1. **JWT Token:**
   - Frontend luôn lấy fresh token: `Auth.currentSession()`
   - Token tự động refresh bởi Amplify
   - Không cache token trong localStorage

2. **API Gateway:**
   - Sử dụng Cognito Authorizer
   - Rate limiting (nếu cần)
   - CloudWatch logging enabled

3. **Lambda:**
   - Principle of least privilege cho IAM role
   - Environment variables cho sensitive data
   - Error handling đúng cách

4. **Cognito Groups:**
   - Precedence được set đúng
   - Admin group chỉ assign thủ công
   - Regular audit groups membership

## Files đã tạo/sửa

### Lambda Functions
- `lambda/cognito-triggers/post-confirmation.js` - Auto-assign customer group
- `lambda/cognito-triggers/deploy-lambda.ps1` - Deploy script
- `lambda/admin-operations/manage-coaches.js` - Admin operations Lambda
- `lambda/admin-operations/deploy-lambda.ps1` - Deploy script
- `lambda/admin-operations/setup-api-gateway.ps1` - API Gateway setup script
- `lambda/admin-operations/API_GATEWAY_SETUP.md` - Manual setup guide

### Frontend
- `src/config/api.config.js` - Added `adminOperations` config
- `src/components/admin/ManageCoaches.jsx` - Admin UI để quản lý coaches
- `src/pages/AdminDashboard.jsx` - Admin dashboard với tab management
- `src/pages/CoachDashboard.jsx` - Coach dashboard
- `src/contexts/AuthContext.tsx` - Extract groups from JWT
- `src/utils/permissions.js` - Permission checking utilities
- `src/components/ProtectedRoute.jsx` - Role-based route protection

### Documentation
- `DOCUMENT/RBAC_ADMIN_COACH_DEPLOYMENT.md` - This file

## Next Steps

Sau khi hoàn thành deployment:

1. ✅ Tạo admin user đầu tiên
2. ✅ Test workflow: Register > Login > Assign Coach > Coach Login
3. ✅ Monitor CloudWatch logs
4. ⏳ Thêm features cho Coach Dashboard (nếu cần)
5. ⏳ Implement coach assignment cho users (coach quản lý users nào)
6. ⏳ Analytics và reporting cho admin

## Support

Nếu gặp vấn đề:
1. Check CloudWatch Logs
2. Verify IAM permissions
3. Test API Gateway endpoints với Postman
4. Review Cognito User Pool configuration
