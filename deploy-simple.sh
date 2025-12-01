#!/bin/bash

# Simple Deploy Script for LeafLungs Frontend
# Usage: ./deploy-simple.sh

set -e

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
CYAN='\033[0;36m'
NC='\033[0m'

echo -e "${CYAN}"
echo "========================================"
echo "  LeafLungs Frontend Deployment"
echo "========================================"
echo -e "${NC}"

# Load .env
echo -e "${YELLOW}[1/5] Loading environment variables...${NC}"
if [ -f .env ]; then
    export $(cat .env | grep -v '^#' | grep -v '^\s*$' | xargs)
    echo -e "${GREEN}✓ Environment variables loaded${NC}"
else
    echo -e "${RED}✗ Error: .env file not found!${NC}"
    exit 1
fi

BUILD_DIR="./dist"

echo ""
echo -e "${CYAN}Configuration:${NC}"
echo -e "  S3 Bucket: ${GREEN}$S3_BUCKET_NAME${NC}"
echo -e "  CloudFront ID: ${GREEN}$CLOUDFRONT_DISTRIBUTION_ID${NC}"
echo -e "  Region: ${GREEN}$AWS_REGION${NC}"
echo ""

# Confirm
read -p "$(echo -e ${YELLOW}Continue with deployment? [y/N]: ${NC})" CONFIRM
if [[ ! "$CONFIRM" =~ ^[Yy]$ ]]; then
    echo -e "${RED}Deployment cancelled${NC}"
    exit 0
fi

echo ""

# Clean
echo -e "${YELLOW}[2/5] Cleaning old build...${NC}"
if [ -d "$BUILD_DIR" ]; then
    rm -rf "$BUILD_DIR"
    echo -e "${GREEN}✓ Old build cleaned${NC}"
fi

# Build
echo -e "${YELLOW}[3/5] Building application...${NC}"
npm run build

if [ $? -ne 0 ]; then
    echo -e "${RED}✗ Build failed!${NC}"
    exit 1
fi

FILE_COUNT=$(find "$BUILD_DIR" -type f | wc -l)
echo -e "${GREEN}✓ Build completed: $FILE_COUNT files${NC}"

# Sync to S3
echo -e "${YELLOW}[4/5] Syncing to S3...${NC}"
aws s3 sync "$BUILD_DIR" "s3://$S3_BUCKET_NAME/" \
  --region "$AWS_REGION" \
  --delete

echo -e "${GREEN}✓ Files synced to S3${NC}"

# Invalidate CloudFront
echo -e "${YELLOW}[5/5] Invalidating CloudFront cache...${NC}"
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

# Get CloudFront domain
CF_DOMAIN=$(aws cloudfront get-distribution \
  --id "$CLOUDFRONT_DISTRIBUTION_ID" \
  --query 'Distribution.DomainName' \
  --output text 2>/dev/null)

echo ""
echo -e "${GREEN}"
echo "========================================"
echo "  DEPLOYMENT SUCCESSFUL!"
echo "========================================"
echo -e "${NC}"

echo -e "${CYAN}Your website is live at:${NC}"
echo -e "${BLUE}https://$CF_DOMAIN${NC}"
echo ""
echo -e "Invalidation ID: ${GREEN}$INVALIDATION_ID${NC}"
echo -e "Files deployed: ${GREEN}$FILE_COUNT${NC}"
echo ""
