# Simple Deploy Script for LeafLungs Frontend
# Usage: .\deploy-simple.ps1

param(
    [switch]$SkipBuild
)

$ErrorActionPreference = "Stop"

Write-Host "`n========================================" -ForegroundColor Cyan
Write-Host "  LeafLungs Frontend Deployment" -ForegroundColor Cyan
Write-Host "========================================`n" -ForegroundColor Cyan

# Load .env file
Write-Host "[1/5] Loading environment variables..." -ForegroundColor Yellow
if (Test-Path .env) {
    Get-Content .env | ForEach-Object {
        if ($_ -match '^\s*([^#][^=]+)=(.+)$') {
            $name = $matches[1].Trim()
            $value = $matches[2].Trim()
            Set-Item -Path "env:$name" -Value $value
        }
    }
    Write-Host "OK Environment variables loaded" -ForegroundColor Green
} else {
    Write-Host "ERROR: .env file not found!" -ForegroundColor Red
    exit 1
}

$S3_BUCKET = $env:S3_BUCKET_NAME
$CF_DIST_ID = $env:CLOUDFRONT_DISTRIBUTION_ID
$AWS_REGION = $env:AWS_REGION
$BUILD_DIR = "dist"

Write-Host "`nConfiguration:" -ForegroundColor Cyan
Write-Host "  S3 Bucket: $S3_BUCKET" -ForegroundColor White
Write-Host "  CloudFront ID: $CF_DIST_ID" -ForegroundColor White
Write-Host "  Region: $AWS_REGION`n" -ForegroundColor White

# Confirm
$confirm = Read-Host "Continue with deployment? [y/N]"
if ($confirm -ne 'y' -and $confirm -ne 'Y') {
    Write-Host "Deployment cancelled" -ForegroundColor Red
    exit 0
}

Write-Host ""

# Clean old build
Write-Host "[2/5] Cleaning old build..." -ForegroundColor Yellow
if (Test-Path $BUILD_DIR) {
    Remove-Item -Recurse -Force $BUILD_DIR
    Write-Host "OK Old build cleaned" -ForegroundColor Green
}

# Build
if (-not $SkipBuild) {
    Write-Host "[3/5] Building application..." -ForegroundColor Yellow
    npm run build

    if ($LASTEXITCODE -ne 0) {
        Write-Host "ERROR: Build failed!" -ForegroundColor Red
        exit 1
    }

    $fileCount = (Get-ChildItem -Recurse -File $BUILD_DIR | Measure-Object).Count
    Write-Host "OK Build completed: $fileCount files" -ForegroundColor Green
} else {
    Write-Host "[3/5] Skipping build..." -ForegroundColor Yellow
}

# Sync to S3
Write-Host "[4/5] Syncing to S3..." -ForegroundColor Yellow

Write-Host "  Uploading files..." -ForegroundColor Cyan
aws s3 sync $BUILD_DIR "s3://$S3_BUCKET/" --region $AWS_REGION --delete

if ($LASTEXITCODE -ne 0) {
    Write-Host "ERROR: S3 sync failed!" -ForegroundColor Red
    exit 1
}

Write-Host "OK Files synced to S3" -ForegroundColor Green

# Invalidate CloudFront
Write-Host "[5/5] Invalidating CloudFront cache..." -ForegroundColor Yellow

$invalidation = aws cloudfront create-invalidation `
    --distribution-id $CF_DIST_ID `
    --paths "/*" `
    --output json | ConvertFrom-Json

$invId = $invalidation.Invalidation.Id

if ($invId) {
    Write-Host "OK Invalidation created: $invId" -ForegroundColor Green
} else {
    Write-Host "ERROR: Failed to create invalidation" -ForegroundColor Red
    exit 1
}

# Get CloudFront domain
$cfDomain = aws cloudfront get-distribution `
    --id $CF_DIST_ID `
    --query 'Distribution.DomainName' `
    --output text

Write-Host "`n========================================" -ForegroundColor Green
Write-Host "  DEPLOYMENT SUCCESSFUL!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green

Write-Host "`nYour website is live at:" -ForegroundColor Cyan
Write-Host "https://$cfDomain" -ForegroundColor Blue

Write-Host "`nInvalidation ID: $invId" -ForegroundColor White
Write-Host "Files deployed: $fileCount" -ForegroundColor White
Write-Host "`n"
