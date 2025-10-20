# Deploy Script for LeafLungs Frontend to S3 + CloudFront (PowerShell)
# Usage: .\deploy.ps1

param(
    [switch]$SkipConfirm,
    [switch]$NoBuild
)

$ErrorActionPreference = "Stop"

# Colors
function Write-ColorOutput($ForegroundColor) {
    $fc = $host.UI.RawUI.ForegroundColor
    $host.UI.RawUI.ForegroundColor = $ForegroundColor
    if ($args) {
        Write-Output $args
    }
    $host.UI.RawUI.ForegroundColor = $fc
}

# Banner
Write-ColorOutput Cyan "
╔══════════════════════════════════════════════════╗
║                                                  ║
║     LeafLungs Frontend Deployment Script        ║
║                  (PowerShell)                    ║
║                                                  ║
╚══════════════════════════════════════════════════╝
"

# Load .env file
Write-ColorOutput Yellow "[1/6] Loading environment variables..."
if (Test-Path .env) {
    Get-Content .env | ForEach-Object {
        if ($_ -match '^\s*([^#][^=]+)=(.+)$') {
            $name = $matches[1].Trim()
            $value = $matches[2].Trim()
            Set-Item -Path "env:$name" -Value $value
        }
    }
    Write-ColorOutput Green "✓ Environment variables loaded"
} else {
    Write-ColorOutput Red "✗ Error: .env file not found!"
    Write-ColorOutput Yellow "Please create .env file with:"
    Write-Host "  S3_BUCKET_NAME=your-bucket-name"
    Write-Host "  CLOUDFRONT_DISTRIBUTION_ID=your-distribution-id"
    Write-Host "  AWS_REGION=us-east-1"
    exit 1
}

# Verify required variables
$requiredVars = @("S3_BUCKET_NAME", "CLOUDFRONT_DISTRIBUTION_ID", "AWS_REGION")
foreach ($var in $requiredVars) {
    if ([string]::IsNullOrEmpty((Get-Item "env:$var" -ErrorAction SilentlyContinue).Value)) {
        Write-ColorOutput Red "✗ Error: $var is not set in .env file"
        exit 1
    }
}

$S3_BUCKET_NAME = $env:S3_BUCKET_NAME
$CLOUDFRONT_DISTRIBUTION_ID = $env:CLOUDFRONT_DISTRIBUTION_ID
$AWS_REGION = $env:AWS_REGION
$BUILD_DIR = "./dist"

# Display configuration
Write-Host ""
Write-ColorOutput Cyan "Configuration:"
Write-Host "  S3 Bucket: " -NoNewline; Write-ColorOutput Green $S3_BUCKET_NAME
Write-Host "  Region: " -NoNewline; Write-ColorOutput Green $AWS_REGION
Write-Host "  CloudFront: " -NoNewline; Write-ColorOutput Green $CLOUDFRONT_DISTRIBUTION_ID
Write-Host ""

# Confirm deployment
if (-not $SkipConfirm) {
    $confirm = Read-Host "Continue with deployment? [y/N]"
    if ($confirm -ne 'y' -and $confirm -ne 'Y') {
        Write-ColorOutput Red "Deployment cancelled"
        exit 0
    }
}

Write-Host ""

# Step 1: Clean old build
Write-ColorOutput Yellow "[2/6] Cleaning old build..."
if (Test-Path $BUILD_DIR) {
    Remove-Item -Recurse -Force $BUILD_DIR
    Write-ColorOutput Green "✓ Old build cleaned"
} else {
    Write-ColorOutput Green "✓ No old build to clean"
}

# Step 2: Build application
if (-not $NoBuild) {
    Write-ColorOutput Yellow "[3/6] Building application..."
    npm run build

    if ($LASTEXITCODE -ne 0) {
        Write-ColorOutput Red "✗ Build failed!"
        exit 1
    }

    if (-not (Test-Path $BUILD_DIR)) {
        Write-ColorOutput Red "✗ Build directory not found!"
        exit 1
    }

    $fileCount = (Get-ChildItem -Recurse -File $BUILD_DIR | Measure-Object).Count
    Write-ColorOutput Green "✓ Build completed: $fileCount files"
} else {
    Write-ColorOutput Yellow "[3/6] Skipping build (NoBuild flag set)..."
}

# Step 3: Sync to S3
Write-ColorOutput Yellow "[4/6] Syncing files to S3..."

$totalSize = (Get-ChildItem -Recurse -File $BUILD_DIR | Measure-Object -Property Length -Sum).Sum
$totalSizeMB = [math]::Round($totalSize / 1MB, 2)
Write-ColorOutput Cyan "  Total size: $totalSizeMB MB"

# Upload HTML files
Write-ColorOutput Cyan "  → Uploading HTML files (no cache)..."
aws s3 sync $BUILD_DIR "s3://$S3_BUCKET_NAME/" `
    --region $AWS_REGION `
    --exclude "*" `
    --include "*.html" `
    --cache-control "no-cache, no-store, must-revalidate" `
    --metadata-directive REPLACE `
    --delete

# Upload JS files
Write-ColorOutput Cyan "  → Uploading JS files (1 year cache)..."
aws s3 sync $BUILD_DIR "s3://$S3_BUCKET_NAME/" `
    --region $AWS_REGION `
    --exclude "*" `
    --include "*.js" `
    --cache-control "public, max-age=31536000, immutable" `
    --metadata-directive REPLACE `
    --content-type "text/javascript; charset=utf-8" `
    --delete

# Upload CSS files
Write-ColorOutput Cyan "  → Uploading CSS files (1 year cache)..."
aws s3 sync $BUILD_DIR "s3://$S3_BUCKET_NAME/" `
    --region $AWS_REGION `
    --exclude "*" `
    --include "*.css" `
    --cache-control "public, max-age=31536000, immutable" `
    --metadata-directive REPLACE `
    --content-type "text/css; charset=utf-8" `
    --delete

# Upload images
Write-ColorOutput Cyan "  → Uploading images (30 days cache)..."
aws s3 sync $BUILD_DIR "s3://$S3_BUCKET_NAME/" `
    --region $AWS_REGION `
    --exclude "*.html" `
    --exclude "*.js" `
    --exclude "*.css" `
    --include "*.png" `
    --include "*.jpg" `
    --include "*.jpeg" `
    --include "*.gif" `
    --include "*.svg" `
    --include "*.ico" `
    --include "*.webp" `
    --cache-control "public, max-age=2592000" `
    --metadata-directive REPLACE `
    --delete

# Upload fonts
Write-ColorOutput Cyan "  → Uploading fonts (1 year cache)..."
aws s3 sync $BUILD_DIR "s3://$S3_BUCKET_NAME/" `
    --region $AWS_REGION `
    --exclude "*" `
    --include "*.woff" `
    --include "*.woff2" `
    --include "*.ttf" `
    --include "*.eot" `
    --cache-control "public, max-age=31536000, immutable" `
    --metadata-directive REPLACE `
    --delete

# Upload other files
Write-ColorOutput Cyan "  → Uploading other files (1 day cache)..."
aws s3 sync $BUILD_DIR "s3://$S3_BUCKET_NAME/" `
    --region $AWS_REGION `
    --exclude "*.html" `
    --exclude "*.js" `
    --exclude "*.css" `
    --exclude "*.png" `
    --exclude "*.jpg" `
    --exclude "*.jpeg" `
    --exclude "*.gif" `
    --exclude "*.svg" `
    --exclude "*.ico" `
    --exclude "*.webp" `
    --exclude "*.woff" `
    --exclude "*.woff2" `
    --exclude "*.ttf" `
    --exclude "*.eot" `
    --cache-control "public, max-age=86400" `
    --metadata-directive REPLACE `
    --delete

Write-ColorOutput Green "✓ All files synced to S3"

# Step 4: Verify upload
Write-ColorOutput Yellow "[5/6] Verifying deployment..."
$s3FileCount = (aws s3 ls "s3://$S3_BUCKET_NAME/" --recursive --region $AWS_REGION | Measure-Object).Count
Write-ColorOutput Green "✓ Files in S3 bucket: $s3FileCount"

# Step 5: Invalidate CloudFront cache
Write-ColorOutput Yellow "[6/6] Invalidating CloudFront cache..."
$invalidationOutput = aws cloudfront create-invalidation `
    --distribution-id $CLOUDFRONT_DISTRIBUTION_ID `
    --paths "/*" `
    --output json | ConvertFrom-Json

$invalidationId = $invalidationOutput.Invalidation.Id

if ([string]::IsNullOrEmpty($invalidationId)) {
    Write-ColorOutput Red "✗ Failed to create invalidation"
    exit 1
}

Write-ColorOutput Green "✓ Invalidation created: $invalidationId"

# Wait for invalidation
Write-ColorOutput Cyan "  Waiting for invalidation to complete..."
Write-Host "  " -NoNewline
$i = 0
$spinner = @('-', '\', '|', '/')

# Start the wait process in background
$job = Start-Job -ScriptBlock {
    param($distId, $invId)
    aws cloudfront wait invalidation-completed --distribution-id $distId --id $invId
} -ArgumentList $CLOUDFRONT_DISTRIBUTION_ID, $invalidationId

while ($job.State -eq 'Running') {
    Write-Host "`r  $($spinner[$i % 4]) Invalidating cache..." -NoNewline
    Start-Sleep -Milliseconds 100
    $i++
}

$job | Wait-Job | Out-Null
$job | Remove-Job

Write-Host "`r" -NoNewline
Write-ColorOutput Green "✓ Cache invalidation completed     "

# Get CloudFront domain
$cfDomain = (aws cloudfront get-distribution `
    --id $CLOUDFRONT_DISTRIBUTION_ID `
    --query 'Distribution.DomainName' `
    --output text 2>$null)

if ([string]::IsNullOrEmpty($cfDomain)) {
    $cfDomain = $CLOUDFRONT_DISTRIBUTION_ID
}

# Success banner
Write-Host ""
Write-ColorOutput Green "
╔══════════════════════════════════════════════════╗
║                                                  ║
║        🎉 DEPLOYMENT SUCCESSFUL! 🎉              ║
║                                                  ║
╚══════════════════════════════════════════════════╝
"

Write-ColorOutput Cyan "Deployment Summary:"
Write-Host "  Files deployed: " -NoNewline; Write-ColorOutput Green $fileCount
Write-Host "  Total size: " -NoNewline; Write-ColorOutput Green "$totalSizeMB MB"
Write-Host "  S3 Bucket: " -NoNewline; Write-ColorOutput Green $S3_BUCKET_NAME
Write-Host "  Invalidation: " -NoNewline; Write-ColorOutput Green $invalidationId
Write-Host ""
Write-ColorOutput Yellow "Your website is live at:"
Write-ColorOutput Blue "https://$cfDomain"
Write-Host ""
Write-ColorOutput Cyan "Next steps:"
Write-Host "  1. Test your application at the URL above"
Write-Host "  2. Verify all pages load correctly"
Write-Host "  3. Check browser console for errors"
Write-Host "  4. Test authentication with Cognito"
Write-Host ""
Write-ColorOutput Green "Happy deploying! 🚀"
Write-Host ""
