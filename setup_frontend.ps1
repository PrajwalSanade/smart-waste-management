# Smart Waste Management - Frontend Setup Script (PowerShell)
# Run from project root: .\setup_frontend.ps1

Write-Host "=== Smart Waste Frontend Setup ===" -ForegroundColor Cyan

$frontendPath = Join-Path $PSScriptRoot "Frontend"
Set-Location $frontendPath

# Check Node.js
try {
    $nodeVersion = node --version
    Write-Host "Found Node: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "Node.js not found. Please install from https://nodejs.org" -ForegroundColor Red
    exit 1
}

# Install dependencies
Write-Host "Installing npm dependencies..." -ForegroundColor Yellow
npm install

# Create .env if not exists
if (-not (Test-Path ".env")) {
    Write-Host "Creating .env from .env.example..." -ForegroundColor Yellow
    Copy-Item .env.example .env
    Write-Host "Edit Frontend\.env if your backend runs on a different URL." -ForegroundColor Cyan
}

Write-Host ""
Write-Host "Frontend setup complete!" -ForegroundColor Green
Write-Host "Start the dev server with: cd Frontend && npm run dev" -ForegroundColor Cyan
