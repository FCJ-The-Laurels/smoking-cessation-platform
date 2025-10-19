#!/bin/bash

# Generate AWS Config Files from Templates
# Usage: ./generate-configs.sh

set -e

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

echo -e "${BLUE}Generating AWS config files from templates...${NC}"
echo ""

# Load .env file
if [ ! -f .env ]; then
    echo -e "${RED}Error: .env file not found!${NC}"
    exit 1
fi

# Export variables from .env
export $(cat .env | grep -v '^#' | grep -v '^\s*$' | xargs)

# Required variables
REQUIRED_VARS=(
    "S3_BUCKET_NAME"
    "CLOUDFRONT_DISTRIBUTION_ID"
    "AWS_REGION"
)

# Check required variables
for var in "${REQUIRED_VARS[@]}"; do
    if [ -z "${!var}" ]; then
        echo -e "${YELLOW}Warning: $var not set in .env${NC}"
    fi
done

# Generate CloudFront config (if template exists)
if [ -f cloudfront-config.template.json ]; then
    echo -e "${YELLOW}[1/2] Generating cloudfront-config.json...${NC}"

    # Set defaults if not in .env
    CALLER_REFERENCE=${CALLER_REFERENCE:-"leaflungs-$(date +%s)"}
    OAI_ID=${OAI_ID:-"E1QBE8QPYHH5P9"}

    cat cloudfront-config.template.json \
        | sed "s|{{S3_BUCKET_NAME}}|$S3_BUCKET_NAME|g" \
        | sed "s|{{OAI_ID}}|$OAI_ID|g" \
        | sed "s|{{CALLER_REFERENCE}}|$CALLER_REFERENCE|g" \
        > cloudfront-config.json

    echo -e "${GREEN}✓ Generated: cloudfront-config.json${NC}"
else
    echo -e "${YELLOW}⊘ Skipped: cloudfront-config.template.json not found${NC}"
fi

# Generate WAF rules (if template exists)
if [ -f waf-rules.template.json ]; then
    echo -e "${YELLOW}[2/2] Generating waf-rules.json...${NC}"

    # Set defaults if not in .env
    WAF_NAME=${WAF_NAME:-"leaflungs-waf"}

    cat waf-rules.template.json \
        | sed "s|{{WAF_NAME}}|$WAF_NAME|g" \
        > waf-rules.json

    echo -e "${GREEN}✓ Generated: waf-rules.json${NC}"
else
    echo -e "${YELLOW}⊘ Skipped: waf-rules.template.json not found${NC}"
fi

echo ""
echo -e "${GREEN}All config files generated successfully!${NC}"
echo ""
echo -e "${BLUE}Generated files:${NC}"
[ -f cloudfront-config.json ] && echo "  • cloudfront-config.json"
[ -f waf-rules.json ] && echo "  • waf-rules.json"
echo ""
echo -e "${YELLOW}Note: These files contain your actual AWS resource IDs.${NC}"
echo -e "${YELLOW}Make sure they are listed in .gitignore!${NC}"
echo ""
