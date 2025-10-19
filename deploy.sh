#!/bin/bash

# Deploy Script for LeafLungs Frontend to S3 + CloudFront
# Usage: ./deploy.sh

set -e  # Exit on error

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
CYAN='\033[0;36m'
NC='\033[0m' # No Color

# Banner
echo -e "${CYAN}"
echo "╔══════════════════════════════════════════════════╗"
echo "║                                                  ║"
echo "║     LeafLungs Frontend Deployment Script        ║"
echo "║                                                  ║"
echo "╚══════════════════════════════════════════════════╝"
echo -e "${NC}"

# Load environment variables
if [ -f .env ]; then
    echo -e "${YELLOW}[1/6] Loading environment variables...${NC}"
    export $(cat .env | grep -v '^#' | grep -v '^\s*$' | xargs)
    echo -e "${GREEN}✓ Environment variables loaded${NC}"
else
    echo -e "${RED}✗ Error: .env file not found!${NC}"
    echo -e "${YELLOW}Please create .env file with:${NC}"
    echo "  S3_BUCKET_NAME=your-bucket-name"
    echo "  CLOUDFRONT_DISTRIBUTION_ID=your-distribution-id"
    echo "  AWS_REGION=us-east-1"
    exit 1
fi

# Verify required variables
REQUIRED_VARS=("S3_BUCKET_NAME" "CLOUDFRONT_DISTRIBUTION_ID" "AWS_REGION")
for var in "${REQUIRED_VARS[@]}"; do
    if [ -z "${!var}" ]; then
        echo -e "${RED}✗ Error: $var is not set in .env file${NC}"
        exit 1
    fi
done

BUILD_DIR="./dist"

# Display configuration
echo ""
echo -e "${CYAN}Configuration:${NC}"
echo -e "  S3 Bucket: ${GREEN}$S3_BUCKET_NAME${NC}"
echo -e "  Region: ${GREEN}$AWS_REGION${NC}"
echo -e "  CloudFront: ${GREEN}$CLOUDFRONT_DISTRIBUTION_ID${NC}"
echo ""

# Confirm deployment
read -p "$(echo -e ${YELLOW}Continue with deployment? [y/N]: ${NC})" CONFIRM
if [[ ! "$CONFIRM" =~ ^[Yy]$ ]]; then
    echo -e "${RED}Deployment cancelled${NC}"
    exit 0
fi

echo ""

# Step 1: Clean old build
echo -e "${YELLOW}[2/6] Cleaning old build...${NC}"
if [ -d "$BUILD_DIR" ]; then
    rm -rf "$BUILD_DIR"
    echo -e "${GREEN}✓ Old build cleaned${NC}"
else
    echo -e "${GREEN}✓ No old build to clean${NC}"
fi

# Step 2: Build application
echo -e "${YELLOW}[3/6] Building application...${NC}"
npm run build

if [ $? -ne 0 ]; then
    echo -e "${RED}✗ Build failed!${NC}"
    exit 1
fi

if [ ! -d "$BUILD_DIR" ]; then
    echo -e "${RED}✗ Build directory not found!${NC}"
    exit 1
fi

# Count files
FILE_COUNT=$(find "$BUILD_DIR" -type f | wc -l)
echo -e "${GREEN}✓ Build completed: $FILE_COUNT files${NC}"

# Step 3: Sync to S3 with proper cache control
echo -e "${YELLOW}[4/6] Syncing files to S3...${NC}"

# Function to get file size
get_size() {
    du -sh "$BUILD_DIR" 2>/dev/null | cut -f1 || echo "unknown"
}

TOTAL_SIZE=$(get_size)
echo -e "${CYAN}  Total size: $TOTAL_SIZE${NC}"

# Upload HTML files (no cache - always get fresh version)
echo -e "${CYAN}  → Uploading HTML files (no cache)...${NC}"
aws s3 sync "$BUILD_DIR" "s3://$S3_BUCKET_NAME/" \
  --region "$AWS_REGION" \
  --exclude "*" \
  --include "*.html" \
  --cache-control "no-cache, no-store, must-revalidate" \
  --metadata-directive REPLACE \
  --delete

# Upload JS files (long cache - immutable with hash in filename)
echo -e "${CYAN}  → Uploading JS files (1 year cache)...${NC}"
aws s3 sync "$BUILD_DIR" "s3://$S3_BUCKET_NAME/" \
  --region "$AWS_REGION" \
  --exclude "*" \
  --include "*.js" \
  --cache-control "public, max-age=31536000, immutable" \
  --metadata-directive REPLACE \
  --content-type "text/javascript; charset=utf-8" \
  --delete

# Upload CSS files (long cache - immutable with hash in filename)
echo -e "${CYAN}  → Uploading CSS files (1 year cache)...${NC}"
aws s3 sync "$BUILD_DIR" "s3://$S3_BUCKET_NAME/" \
  --region "$AWS_REGION" \
  --exclude "*" \
  --include "*.css" \
  --cache-control "public, max-age=31536000, immutable" \
  --metadata-directive REPLACE \
  --content-type "text/css; charset=utf-8" \
  --delete

# Upload image files (30 days cache)
echo -e "${CYAN}  → Uploading images (30 days cache)...${NC}"
aws s3 sync "$BUILD_DIR" "s3://$S3_BUCKET_NAME/" \
  --region "$AWS_REGION" \
  --exclude "*.html" \
  --exclude "*.js" \
  --exclude "*.css" \
  --include "*.png" \
  --include "*.jpg" \
  --include "*.jpeg" \
  --include "*.gif" \
  --include "*.svg" \
  --include "*.ico" \
  --include "*.webp" \
  --cache-control "public, max-age=2592000" \
  --metadata-directive REPLACE \
  --delete

# Upload fonts (1 year cache)
echo -e "${CYAN}  → Uploading fonts (1 year cache)...${NC}"
aws s3 sync "$BUILD_DIR" "s3://$S3_BUCKET_NAME/" \
  --region "$AWS_REGION" \
  --exclude "*" \
  --include "*.woff" \
  --include "*.woff2" \
  --include "*.ttf" \
  --include "*.eot" \
  --cache-control "public, max-age=31536000, immutable" \
  --metadata-directive REPLACE \
  --delete

# Upload other files (1 day cache)
echo -e "${CYAN}  → Uploading other files (1 day cache)...${NC}"
aws s3 sync "$BUILD_DIR" "s3://$S3_BUCKET_NAME/" \
  --region "$AWS_REGION" \
  --exclude "*.html" \
  --exclude "*.js" \
  --exclude "*.css" \
  --exclude "*.png" \
  --exclude "*.jpg" \
  --exclude "*.jpeg" \
  --exclude "*.gif" \
  --exclude "*.svg" \
  --exclude "*.ico" \
  --exclude "*.webp" \
  --exclude "*.woff" \
  --exclude "*.woff2" \
  --exclude "*.ttf" \
  --exclude "*.eot" \
  --cache-control "public, max-age=86400" \
  --metadata-directive REPLACE \
  --delete

echo -e "${GREEN}✓ All files synced to S3${NC}"

# Step 4: Verify upload
echo -e "${YELLOW}[5/6] Verifying deployment...${NC}"
S3_FILE_COUNT=$(aws s3 ls "s3://$S3_BUCKET_NAME/" --recursive --region "$AWS_REGION" | wc -l)
echo -e "${GREEN}✓ Files in S3 bucket: $S3_FILE_COUNT${NC}"

# Step 5: Invalidate CloudFront cache
echo -e "${YELLOW}[6/6] Invalidating CloudFront cache...${NC}"
INVALIDATION_OUTPUT=$(aws cloudfront create-invalidation \
  --distribution-id "$CLOUDFRONT_DISTRIBUTION_ID" \
  --paths "/*" \
  --output json)

INVALIDATION_ID=$(echo "$INVALIDATION_OUTPUT" | grep -o '"Id": "[^"]*' | cut -d'"' -f4)

if [ -z "$INVALIDATION_ID" ]; then
    echo -e "${RED}✗ Failed to create invalidation${NC}"
    exit 1
fi

echo -e "${GREEN}✓ Invalidation created: $INVALIDATION_ID${NC}"

# Optional: Wait for invalidation to complete
echo -e "${CYAN}  Waiting for invalidation to complete...${NC}"
aws cloudfront wait invalidation-completed \
  --distribution-id "$CLOUDFRONT_DISTRIBUTION_ID" \
  --id "$INVALIDATION_ID" \
  2>/dev/null &
WAIT_PID=$!

# Show spinner while waiting
spin='-\|/'
i=0
while kill -0 $WAIT_PID 2>/dev/null; do
  i=$(( (i+1) %4 ))
  printf "\r  ${CYAN}${spin:$i:1} Invalidating cache...${NC}"
  sleep 0.1
done
wait $WAIT_PID

printf "\r${GREEN}✓ Cache invalidation completed     ${NC}\n"

# Get CloudFront domain
CF_DOMAIN=$(aws cloudfront get-distribution \
  --id "$CLOUDFRONT_DISTRIBUTION_ID" \
  --query 'Distribution.DomainName' \
  --output text 2>/dev/null || echo "$CLOUDFRONT_DISTRIBUTION_ID")

# Success banner
echo ""
echo -e "${GREEN}"
echo "╔══════════════════════════════════════════════════╗"
echo "║                                                  ║"
echo "║        🎉 DEPLOYMENT SUCCESSFUL! 🎉              ║"
echo "║                                                  ║"
echo "╚══════════════════════════════════════════════════╝"
echo -e "${NC}"

echo -e "${CYAN}Deployment Summary:${NC}"
echo -e "  Files deployed: ${GREEN}$FILE_COUNT${NC}"
echo -e "  Total size: ${GREEN}$TOTAL_SIZE${NC}"
echo -e "  S3 Bucket: ${GREEN}$S3_BUCKET_NAME${NC}"
echo -e "  Invalidation: ${GREEN}$INVALIDATION_ID${NC}"
echo ""
echo -e "${YELLOW}Your website is live at:${NC}"
echo -e "${BLUE}https://$CF_DOMAIN${NC}"
echo ""
echo -e "${CYAN}Next steps:${NC}"
echo "  1. Test your application at the URL above"
echo "  2. Verify all pages load correctly"
echo "  3. Check browser console for errors"
echo "  4. Test authentication with Cognito"
echo ""
echo -e "${GREEN}Happy deploying! 🚀${NC}"
echo ""
