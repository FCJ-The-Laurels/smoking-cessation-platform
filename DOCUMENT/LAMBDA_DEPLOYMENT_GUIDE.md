# Lambda Cognito Trigger Deployment Guide

## Tổng quan

Hệ thống sử dụng AWS Lambda Post-Confirmation Trigger để tự động assign user mới vào group "customer" sau khi đăng ký thành công.

## Kiến trúc

```
User đăng ký → Cognito → Lambda Trigger → Tạo user DB + Assign group "customer"
```

## Deployment Steps

### 1. Chuẩn bị

Đảm bảo bạn đã có:
- AWS CLI đã được cấu hình
- PowerShell (Windows) hoặc Bash (Linux/Mac)
- Thông tin User Service URL và API Key

### 2. Deploy Lambda Function

```powershell
cd lambda/cognito-triggers

# Deploy with auto-assign customer group enabled
.\deploy-lambda.ps1 `
  -UserServiceUrl "https://your-nlb-url.ap-southeast-1.elb.amazonaws.com" `
  -UserServiceApiKey "your-api-key-here" `
  -Region "ap-southeast-1" `
  -UserPoolId "ap-southeast-1_xxxxxxxxx"
```

**Environment Variables được set:**
- `USER_SERVICE_URL`: Backend API endpoint
- `USER_SERVICE_API_KEY`: API key để authenticate
- `AUTO_ASSIGN_GROUP`: `true` - Bật tính năng auto-assign
- `DEFAULT_USER_GROUP`: `customer` - Group mặc định cho user mới
- `AWS_REGION`: Region của Cognito User Pool

### 3. Verify Lambda Function

```bash
# Kiểm tra Lambda function đã được tạo
aws lambda get-function --function-name CognitoPostConfirmation --region ap-southeast-1

# Kiểm tra environment variables
aws lambda get-function-configuration --function-name CognitoPostConfirmation --region ap-southeast-1
```

Expected output:
```json
{
  "Environment": {
    "Variables": {
      "USER_SERVICE_URL": "https://...",
      "USER_SERVICE_API_KEY": "...",
      "AUTO_ASSIGN_GROUP": "true",
      "DEFAULT_USER_GROUP": "customer",
      "AWS_REGION": "ap-southeast-1"
    }
  }
}
```

### 4. Verify IAM Permissions

Lambda function cần có quyền:
- `cognito-idp:AdminAddUserToGroup` - Add user vào group
- `cognito-idp:AdminListGroupsForUser` - List groups của user

Check IAM role của Lambda:
```bash
aws iam get-role-policy --role-name CognitoPostConfirmationRole --policy-name CognitoGroupManagement --region ap-southeast-1
```

### 5. Test Auto-Assign

**Test Case 1: User đăng ký mới**

1. Đăng ký user mới qua UI hoặc AWS CLI:
```bash
aws cognito-idp sign-up \
  --client-id YOUR_CLIENT_ID \
  --username test@example.com \
  --password "TempPass123!" \
  --user-attributes Name=email,Value=test@example.com Name=name,Value="Test User"
```

2. Confirm user (trong môi trường test, hoặc verify email):
```bash
aws cognito-idp admin-confirm-sign-up \
  --user-pool-id ap-southeast-1_xxxxxxxxx \
  --username test@example.com
```

3. Verify user đã được assign vào group "customer":
```bash
aws cognito-idp admin-list-groups-for-user \
  --user-pool-id ap-southeast-1_xxxxxxxxx \
  --username test@example.com
```

Expected output:
```json
{
  "Groups": [
    {
      "GroupName": "customer",
      "UserPoolId": "ap-southeast-1_xxxxxxxxx",
      "Description": "Regular customers who can use platform features",
      "Precedence": 3,
      "CreationDate": "2024-11-20T10:00:00.000Z",
      "LastModifiedDate": "2024-11-20T10:00:00.000Z"
    }
  ]
}
```

### 6. Check CloudWatch Logs

Monitor Lambda execution:
```bash
# Get latest log stream
aws logs describe-log-streams \
  --log-group-name /aws/lambda/CognitoPostConfirmation \
  --order-by LastEventTime \
  --descending \
  --max-items 1

# View logs
aws logs get-log-events \
  --log-group-name /aws/lambda/CognitoPostConfirmation \
  --log-stream-name "2024/11/20/[$LATEST]xxxxx"
```

**Logs thành công sẽ hiển thị:**
```
START RequestId: xxx
[INFO] Post-confirmation trigger for user: test@example.com
[INFO] Auto-assign enabled, assigning to group: customer
[INFO] Successfully assigned user test@example.com to group customer
[INFO] User created in database with ID: user_xxxxx
END RequestId: xxx
```

## Troubleshooting

### Error: "User already exists in database"

**Nguyên nhân:** User đã được tạo trong DB từ lần đăng ký trước

**Giải pháp:**
- Xóa user khỏi DB backend
- Hoặc update Lambda code để handle duplicate users

### Error: "AccessDeniedException: Not authorized to perform cognito-idp:AdminAddUserToGroup"

**Nguyên nhân:** Lambda IAM role thiếu quyền

**Giải pháp:**
```bash
# Re-deploy với IAM policy mới
.\deploy-lambda.ps1 -UserServiceUrl "..." -UserServiceApiKey "..." -Region "ap-southeast-1" -UserPoolId "..."
```

### Error: "Group 'customer' does not exist"

**Nguyên nhân:** Chưa tạo group "customer" trong Cognito

**Giải pháp:**
```bash
aws cognito-idp create-group \
  --group-name customer \
  --user-pool-id ap-southeast-1_xxxxxxxxx \
  --description "Regular customers who can use platform features" \
  --precedence 3
```

### Lambda trigger không chạy

**Kiểm tra:**
1. Lambda trigger đã được attach vào User Pool:
```bash
aws cognito-idp describe-user-pool --user-pool-id ap-southeast-1_xxxxxxxxx
```

Look for `LambdaConfig.PostConfirmation`

2. Nếu chưa có, attach trigger:
```bash
aws cognito-idp update-user-pool \
  --user-pool-id ap-southeast-1_xxxxxxxxx \
  --lambda-config "PostConfirmation=arn:aws:lambda:ap-southeast-1:ACCOUNT_ID:function:CognitoPostConfirmation"
```

## Update Lambda Code

Nếu cần update code:
```bash
cd lambda/cognito-triggers

# Build new deployment package
# (Code update process)

# Update function
aws lambda update-function-code \
  --function-name CognitoPostConfirmation \
  --zip-file fileb://function.zip
```

## Disable Auto-Assign

Nếu muốn tắt auto-assign tạm thời:
```bash
aws lambda update-function-configuration \
  --function-name CognitoPostConfirmation \
  --environment "Variables={USER_SERVICE_URL=...,USER_SERVICE_API_KEY=...,AUTO_ASSIGN_GROUP=false,DEFAULT_USER_GROUP=customer,AWS_REGION=ap-southeast-1}"
```

## Security Notes

- **API Key:** Không commit API key vào git, sử dụng AWS Secrets Manager trong production
- **IAM Permissions:** Chỉ cấp quyền tối thiểu cần thiết
- **VPC:** Nếu backend trong VPC, cần config Lambda trong VPC và Security Groups
- **Monitoring:** Bật CloudWatch Alarms cho Lambda errors

## Next Steps

Sau khi deploy Lambda trigger, xem [BACKEND_API_REQUIREMENTS.md](./BACKEND_API_REQUIREMENTS.md) để implement backend API cho admin quản lý coaches.
