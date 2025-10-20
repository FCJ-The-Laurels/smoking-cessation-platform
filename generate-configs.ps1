# Generate AWS Config Files from Templates (PowerShell)
# Usage: .\generate-configs.ps1

$ErrorActionPreference = "Stop"

function Write-ColorOutput($ForegroundColor) {
    $fc = $host.UI.RawUI.ForegroundColor
    $host.UI.RawUI.ForegroundColor = $ForegroundColor
    if ($args) {
        Write-Output $args
    }
    $host.UI.RawUI.ForegroundColor = $fc
}

Write-ColorOutput Blue "Generating AWS config files from templates..."
Write-Host ""

# Load .env file
if (-not (Test-Path .env)) {
    Write-ColorOutput Red "Error: .env file not found!"
    exit 1
}

# Parse .env
Get-Content .env | ForEach-Object {
    if ($_ -match '^\s*([^#][^=]+)=(.+)$') {
        $name = $matches[1].Trim()
        $value = $matches[2].Trim()
        Set-Item -Path "env:$name" -Value $value
    }
}

# Get variables
$S3_BUCKET_NAME = $env:S3_BUCKET_NAME
$CLOUDFRONT_DISTRIBUTION_ID = $env:CLOUDFRONT_DISTRIBUTION_ID
$AWS_REGION = $env:AWS_REGION
$OAI_ID = if ($env:OAI_ID) { $env:OAI_ID } else { "E1QBE8QPYHH5P9" }
$WAF_NAME = if ($env:WAF_NAME) { $env:WAF_NAME } else { "leaflungs-waf" }
$CALLER_REFERENCE = if ($env:CALLER_REFERENCE) { $env:CALLER_REFERENCE } else { "leaflungs-" + [DateTimeOffset]::UtcNow.ToUnixTimeSeconds() }

# Generate CloudFront config
if (Test-Path cloudfront-config.template.json) {
    Write-ColorOutput Yellow "[1/2] Generating cloudfront-config.json..."

    $content = Get-Content cloudfront-config.template.json -Raw
    $content = $content -replace '{{S3_BUCKET_NAME}}', $S3_BUCKET_NAME
    $content = $content -replace '{{OAI_ID}}', $OAI_ID
    $content = $content -replace '{{CALLER_REFERENCE}}', $CALLER_REFERENCE

    $content | Set-Content cloudfront-config.json

    Write-ColorOutput Green "✓ Generated: cloudfront-config.json"
} else {
    Write-ColorOutput Yellow "⊘ Skipped: cloudfront-config.template.json not found"
}

# Generate WAF rules
if (Test-Path waf-rules.template.json) {
    Write-ColorOutput Yellow "[2/2] Generating waf-rules.json..."

    $content = Get-Content waf-rules.template.json -Raw
    $content = $content -replace '{{WAF_NAME}}', $WAF_NAME

    $content | Set-Content waf-rules.json

    Write-ColorOutput Green "✓ Generated: waf-rules.json"
} else {
    Write-ColorOutput Yellow "⊘ Skipped: waf-rules.template.json not found"
}

Write-Host ""
Write-ColorOutput Green "All config files generated successfully!"
Write-Host ""
Write-ColorOutput Blue "Generated files:"
if (Test-Path cloudfront-config.json) { Write-Host "  • cloudfront-config.json" }
if (Test-Path waf-rules.json) { Write-Host "  • waf-rules.json" }
Write-Host ""
Write-ColorOutput Yellow "Note: These files contain your actual AWS resource IDs."
Write-ColorOutput Yellow "Make sure they are listed in .gitignore!"
Write-Host ""
