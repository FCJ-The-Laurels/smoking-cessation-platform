# Setup API Gateway PATCH Route - Quick Guide

## Mục đích

Script này tự động thêm PATCH method vào API Gateway endpoint `/api/user-info` để hỗ trợ update user info bằng userId (từ Cognito token).

## Prerequisites

1. **AWS CLI đã cài đặt và cấu hình**
   ```bash
   aws --version
   aws configure list
   ```

2. **IAM Permissions cần thiết:**
   - `apigateway:GET*`
   - `apigateway:PUT*`
   - `apigateway:POST*`
   - `apigateway:CreateDeployment`

3. **AWS Profile đã setup với region ap-southeast-1**

---

## Cách chạy

### Linux/Mac - Bash Script

```bash
# Give execute permission
chmod +x setup-api-gateway-patch.sh

# Run script
./setup-api-gateway-patch.sh
```

### Windows - PowerShell Script

```powershell
# Run PowerShell as Administrator
# Allow script execution (if needed)
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser

# Run script
.\setup-api-gateway-patch.ps1
```

---

## Script sẽ làm gì?

Script tự động thực hiện 10 bước:

1. ✅ Lấy API Gateway ID (tìm API: `smoking-cessation-platform-api`)
2. ✅ Lấy Resource ID của `/api/user-info`
3. ✅ Lấy Cognito Authorizer ID
4. ✅ Lấy VPC Link ID (để kết nối NLB)
5. ✅ Kiểm tra và xóa PATCH method cũ (nếu có)
6. ✅ Tạo PATCH method với Cognito authorization
7. ✅ Tạo Integration với backend NLB (`http://172.0.3.240:8081`)
8. ✅ Tạo Method Response (200 OK)
9. ✅ Tạo Integration Response với CORS headers
10. ✅ Deploy API lên stage `prod`

---

## Output mẫu

```
========================================
API Gateway PATCH Route Setup
========================================

[1/10] Getting API Gateway ID...
✅ API ID: v7agf76rrh

[2/10] Getting Resource ID for /api/user-info...
✅ Resource ID: abc123

[3/10] Getting Cognito Authorizer ID...
✅ Authorizer ID: xyz789

[4/10] Getting VPC Link ID...
✅ VPC Link ID: nlb123

[5/10] Checking if PATCH method exists...

[6/10] Creating PATCH method...
✅ PATCH method created

[7/10] Creating integration with backend...
✅ Integration created

[8/10] Creating method response...
✅ Method response created

[9/10] Creating integration response...
✅ Integration response created

[10/10] Deploying API to prod stage...
✅ API deployed successfully

========================================
Setup Complete!
========================================

✅ PATCH method added to /api/user-info
✅ Integration with backend configured
✅ CORS enabled
✅ API deployed to prod

API Endpoint:
https://v7agf76rrh.execute-api.ap-southeast-1.amazonaws.com/prod/api/user-info

🎉 Done!
```

---

## Test API sau khi setup

### Test với curl:

```bash
# Replace YOUR_COGNITO_TOKEN with actual token
curl -X PATCH \
  https://v7agf76rrh.execute-api.ap-southeast-1.amazonaws.com/prod/api/user-info \
  -H "Authorization: Bearer YOUR_COGNITO_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "Nguyễn Văn A",
    "phoneNumber": "+84987654321",
    "address": "Hà Nội, Việt Nam"
  }'
```

### Test từ Frontend:

Sau khi chạy script, frontend sẽ tự động hoạt động vì đã implement sẵn endpoint.

```javascript
// Từ Profile page, click "Save Changes"
await userService.updateProfile({
  fullName: "Nguyễn Văn A",
  phoneNumber: "+84987654321"
});
```

---

## Troubleshooting

### Issue 1: Script không tìm thấy API
```
❌ Error: API Gateway 'smoking-cessation-platform-api' not found!
```

**Giải pháp:**
- Check region: `aws configure get region` (phải là `ap-southeast-1`)
- List all APIs: `aws apigateway get-rest-apis --region ap-southeast-1`
- Update variable `API_NAME` trong script nếu tên API khác

### Issue 2: Permission denied
```
An error occurred (AccessDeniedException)
```

**Giải pháp:**
- Check IAM permissions cho AWS user/role
- Verify AWS credentials: `aws sts get-caller-identity`

### Issue 3: VPC Link not found
```
⚠️ Warning: No VPC Link found. Using INTERNET integration.
```

**Giải pháp:**
- Script sẽ fallback sang INTERNET connection
- Nếu backend ở private VPC, cần tạo VPC Link trước:
  ```bash
  aws apigateway create-vpc-link \
    --name user-service-vpc-link \
    --target-arns arn:aws:elasticloadbalancing:ap-southeast-1:xxx:loadbalancer/net/user-service-nlb/xxx
  ```

### Issue 4: Backend không response
```
502 Bad Gateway
```

**Giải pháp:**
- Check backend service đang chạy: `curl http://172.0.3.240:8081/api/health/ping`
- Check NLB health check
- Verify security groups

---

## Rollback

Nếu cần xóa PATCH method:

```bash
# Get API ID and Resource ID first (from script output)
API_ID="v7agf76rrh"
RESOURCE_ID="your-resource-id"

# Delete PATCH method
aws apigateway delete-method \
  --rest-api-id $API_ID \
  --resource-id $RESOURCE_ID \
  --http-method PATCH \
  --region ap-southeast-1

# Deploy to remove from prod
aws apigateway create-deployment \
  --rest-api-id $API_ID \
  --stage-name prod \
  --description "Rollback PATCH method" \
  --region ap-southeast-1
```

---

## Files

- `setup-api-gateway-patch.sh` - Bash script (Linux/Mac)
- `setup-api-gateway-patch.ps1` - PowerShell script (Windows)
- `SETUP_API_GATEWAY_README.md` - Hướng dẫn này
- `DOCUMENT/API_GATEWAY_PATCH_SETUP.md` - Hướng dẫn chi tiết manual setup

---

## Support

Nếu gặp vấn đề, check logs:

1. **CloudWatch Logs** - API Gateway execution logs
2. **Backend logs** - Check user-service logs
3. **Script output** - Error messages từ AWS CLI

---

**Last Updated:** 2025-11-30
**Version:** 1.0
**Author:** Auto-generated
