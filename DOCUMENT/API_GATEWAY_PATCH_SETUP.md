# API Gateway - Add PATCH Route for User Info

## Vấn đề

Frontend đang gọi `PATCH /api/user-info` (không có path parameter) để update user info bằng userId từ token, nhưng API Gateway chưa có route này.

**Backend có endpoint:**
```
PATCH /api/user-info
Header: X-User-Id (từ Cognito token)
```

**API Gateway hiện tại chỉ có:**
```
PATCH /api/user-info/{id}  ✅ (với path parameter)
PATCH /api/user-info       ❌ THIẾU (với header X-User-Id)
```

---

## Giải pháp: Thêm Route vào API Gateway

### Option A: AWS Console (Khuyến nghị cho test nhanh)

#### Bước 1: Mở API Gateway Console
```bash
# Truy cập
https://console.aws.amazon.com/apigateway/

# Chọn API: smoking-cessation-platform-api
# Region: ap-southeast-1
```

#### Bước 2: Tạo Resource và Method

1. **Vào tab Resources**
2. **Tìm resource `/api/user-info`** (đã tồn tại)
3. **Click vào `/api/user-info`**
4. **Click "Create Method"**
   - Method type: `PATCH`
   - Integration type: `HTTP Proxy` hoặc `HTTP`
   - Integration endpoint: `http://172.0.3.240:8081/api/user-info` (NLB internal endpoint)
5. **Click "Create"**

#### Bước 3: Configure Method Request

1. Click vào method `PATCH` vừa tạo
2. **Method Request Settings:**
   - Authorization: `AWS_IAM` hoặc `Cognito User Pool Authorizer` (đã config)
   - Request Validator: `Validate body, query string parameters, and headers`
   - API Key Required: `false`

3. **URL Query String Parameters:** None

4. **HTTP Request Headers:**
   - Add header: `X-User-Id` (Required: `true`)

#### Bước 4: Configure Integration Request

1. **HTTP method:** `PATCH`
2. **Endpoint URL:** `http://172.0.3.240:8081/api/user-info`
3. **HTTP Headers:**
   - Mapping source: `context.authorizer.claims.sub`
   - Name: `X-User-Id`
   - Mapped from: `$context.authorizer.claims.sub`

   **Chi tiết mapping:**
   ```
   Header Name: X-User-Id
   Mapped from: $context.authorizer.claims.sub
   ```

#### Bước 5: Test Integration

1. Click **"Test"** tab
2. **Authorization:** Add valid JWT token
3. **Request Body:**
   ```json
   {
     "fullName": "Test User",
     "phoneNumber": "+84123456789"
   }
   ```
4. Click **"Test"**
5. Verify response: `200 OK` với user data updated

#### Bước 6: Deploy API

1. Click **"Deploy API"**
2. **Deployment stage:** `prod`
3. **Deployment description:** "Add PATCH /api/user-info endpoint"
4. Click **"Deploy"**

---

### Option B: AWS CLI (Khuyến nghị cho automation)

#### 1. Get API ID
```bash
aws apigateway get-rest-apis \
  --region ap-southeast-1 \
  --query 'items[?name==`smoking-cessation-platform-api`].[id,name]' \
  --output table
```

Lưu `API_ID` (ví dụ: `v7agf76rrh`)

#### 2. Get Resource ID
```bash
API_ID="v7agf76rrh"

aws apigateway get-resources \
  --rest-api-id $API_ID \
  --region ap-southeast-1 \
  --query 'items[?path==`/api/user-info`].[id,path]' \
  --output table
```

Lưu `RESOURCE_ID`

#### 3. Create PATCH Method
```bash
RESOURCE_ID="<your-resource-id>"

aws apigateway put-method \
  --rest-api-id $API_ID \
  --resource-id $RESOURCE_ID \
  --http-method PATCH \
  --authorization-type COGNITO_USER_POOLS \
  --authorizer-id <your-authorizer-id> \
  --request-parameters "method.request.header.X-User-Id=true" \
  --region ap-southeast-1
```

#### 4. Create Integration
```bash
aws apigateway put-integration \
  --rest-api-id $API_ID \
  --resource-id $RESOURCE_ID \
  --http-method PATCH \
  --type HTTP \
  --integration-http-method PATCH \
  --uri "http://172.0.3.240:8081/api/user-info" \
  --connection-type VPC_LINK \
  --connection-id <your-vpc-link-id> \
  --request-parameters '{"integration.request.header.X-User-Id":"context.authorizer.claims.sub"}' \
  --region ap-southeast-1
```

#### 5. Create Method Response
```bash
aws apigateway put-method-response \
  --rest-api-id $API_ID \
  --resource-id $RESOURCE_ID \
  --http-method PATCH \
  --status-code 200 \
  --response-models '{"application/json":"Empty"}' \
  --region ap-southeast-1
```

#### 6. Create Integration Response
```bash
aws apigateway put-integration-response \
  --rest-api-id $API_ID \
  --resource-id $RESOURCE_ID \
  --http-method PATCH \
  --status-code 200 \
  --region ap-southeast-1
```

#### 7. Enable CORS (nếu cần)
```bash
aws apigateway put-method \
  --rest-api-id $API_ID \
  --resource-id $RESOURCE_ID \
  --http-method OPTIONS \
  --authorization-type NONE \
  --region ap-southeast-1

aws apigateway put-integration \
  --rest-api-id $API_ID \
  --resource-id $RESOURCE_ID \
  --http-method OPTIONS \
  --type MOCK \
  --request-templates '{"application/json":"{\"statusCode\":200}"}' \
  --region ap-southeast-1

aws apigateway put-method-response \
  --rest-api-id $API_ID \
  --resource-id $RESOURCE_ID \
  --http-method OPTIONS \
  --status-code 200 \
  --response-parameters \
    'method.response.header.Access-Control-Allow-Headers=true,method.response.header.Access-Control-Allow-Methods=true,method.response.header.Access-Control-Allow-Origin=true' \
  --region ap-southeast-1

aws apigateway put-integration-response \
  --rest-api-id $API_ID \
  --resource-id $RESOURCE_ID \
  --http-method OPTIONS \
  --status-code 200 \
  --response-parameters \
    '{"method.response.header.Access-Control-Allow-Headers":"'\''Content-Type,X-Amz-Date,Authorization,X-Api-Key,X-Amz-Security-Token,X-User-Id'\''","method.response.header.Access-Control-Allow-Methods":"'\''GET,POST,PUT,PATCH,DELETE,OPTIONS'\''","method.response.header.Access-Control-Allow-Origin":"'\''*'\''}' \
  --region ap-southeast-1
```

#### 8. Deploy API
```bash
aws apigateway create-deployment \
  --rest-api-id $API_ID \
  --stage-name prod \
  --description "Add PATCH /api/user-info endpoint" \
  --region ap-southeast-1
```

---

### Option C: CloudFormation/SAM (Khuyến nghị cho production)

```yaml
# api-gateway-patch-route.yaml
Resources:
  UserInfoPatchMethod:
    Type: AWS::ApiGateway::Method
    Properties:
      RestApiId: !Ref ApiGatewayRestApi
      ResourceId: !Ref UserInfoResource
      HttpMethod: PATCH
      AuthorizationType: COGNITO_USER_POOLS
      AuthorizerId: !Ref CognitoAuthorizer
      RequestParameters:
        method.request.header.X-User-Id: true
      Integration:
        Type: HTTP
        IntegrationHttpMethod: PATCH
        Uri: http://172.0.3.240:8081/api/user-info
        ConnectionType: VPC_LINK
        ConnectionId: !Ref VpcLink
        RequestParameters:
          integration.request.header.X-User-Id: context.authorizer.claims.sub
        IntegrationResponses:
          - StatusCode: 200
      MethodResponses:
        - StatusCode: 200
          ResponseModels:
            application/json: Empty

  # CORS OPTIONS method
  UserInfoOptionsMethod:
    Type: AWS::ApiGateway::Method
    Properties:
      RestApiId: !Ref ApiGatewayRestApi
      ResourceId: !Ref UserInfoResource
      HttpMethod: OPTIONS
      AuthorizationType: NONE
      Integration:
        Type: MOCK
        RequestTemplates:
          application/json: '{"statusCode": 200}'
        IntegrationResponses:
          - StatusCode: 200
            ResponseParameters:
              method.response.header.Access-Control-Allow-Headers: "'Content-Type,X-Amz-Date,Authorization,X-Api-Key,X-Amz-Security-Token,X-User-Id'"
              method.response.header.Access-Control-Allow-Methods: "'GET,POST,PUT,PATCH,DELETE,OPTIONS'"
              method.response.header.Access-Control-Allow-Origin: "'*'"
      MethodResponses:
        - StatusCode: 200
          ResponseParameters:
            method.response.header.Access-Control-Allow-Headers: true
            method.response.header.Access-Control-Allow-Methods: true
            method.response.header.Access-Control-Allow-Origin: true
```

Deploy:
```bash
aws cloudformation deploy \
  --template-file api-gateway-patch-route.yaml \
  --stack-name api-gateway-patch-route \
  --region ap-southeast-1
```

---

## Verify Setup

### 1. Test từ AWS Console
```
API Gateway > Resources > /api/user-info > PATCH > Test
```

### 2. Test từ curl
```bash
# Get token from Cognito
TOKEN="your-cognito-id-token"

curl -X PATCH \
  https://v7agf76rrh.execute-api.ap-southeast-1.amazonaws.com/prod/api/user-info \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "Test User Update",
    "phoneNumber": "+84987654321"
  }'
```

### 3. Test từ Frontend
Sau khi deploy API Gateway, frontend sẽ tự động hoạt động vì đã implement sẵn endpoint `patchInfoByUserId`.

---

## Troubleshooting

### Issue 1: 403 Forbidden
**Nguyên nhân:** Authorizer chưa được config đúng

**Giải pháp:**
1. Check Cognito Authorizer đã được attach vào method
2. Verify JWT token còn hạn
3. Check user pool ID và app client ID

### Issue 2: 502 Bad Gateway
**Nguyên nhân:** NLB không reach được backend

**Giải pháp:**
1. Check NLB health check status
2. Verify backend đang chạy trên `http://172.0.3.240:8081`
3. Check security group cho phép traffic từ VPC Link

### Issue 3: Missing X-User-Id header
**Nguyên nhân:** Integration request mapping chưa đúng

**Giải pháp:**
1. Verify mapping: `$context.authorizer.claims.sub` → `X-User-Id`
2. Check Cognito token có claim `sub`
3. Test với hardcoded UUID trước

### Issue 4: CORS Error
**Nguyên nhân:** OPTIONS method chưa được config

**Giải pháp:**
1. Add OPTIONS method với MOCK integration
2. Configure CORS headers:
   - `Access-Control-Allow-Origin: *`
   - `Access-Control-Allow-Headers: Content-Type,Authorization,X-User-Id`
   - `Access-Control-Allow-Methods: GET,POST,PUT,PATCH,DELETE,OPTIONS`

---

## Summary

Sau khi add route này, API Gateway sẽ có đầy đủ endpoints:

| Method | Path | Headers | Purpose |
|--------|------|---------|---------|
| GET | `/api/user-info/by-user-id` | `X-User-Id` | Get user by userId |
| POST | `/api/user-info` | `X-User-Id` | Create user with data |
| POST | `/api/user-info/empty` | `X-User-Id` | Create empty user |
| PATCH | `/api/user-info` | `X-User-Id` | ✅ **Update by userId** (NEW) |
| PATCH | `/api/user-info/{id}` | - | Update by record ID |
| DELETE | `/api/user-info/{id}` | - | Delete by record ID |

---

## Next Steps

1. ✅ Đã implement auto-create user trong frontend ([user.service.js](../src/service/user.service.js))
2. ⏳ Config API Gateway theo hướng dẫn trên
3. ✅ Test update profile từ frontend
4. ✅ Verify logs trong CloudWatch

---

**Last Updated:** 2025-11-30
**API Gateway ID:** v7agf76rrh
**Region:** ap-southeast-1
**Backend Endpoint:** http://172.0.3.240:8081
