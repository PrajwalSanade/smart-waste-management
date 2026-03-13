# Smart Waste Management - Backend Setup Script (PowerShell)
# Run from project root: .\setup_backend.ps1

Write-Host "=== Smart Waste Backend Setup ===" -ForegroundColor Cyan

$backendPath = Join-Path $PSScriptRoot "Backend"
Set-Location $backendPath

# Check Python
try {
    $pythonVersion = python --version 2>&1
    Write-Host "Found: $pythonVersion" -ForegroundColor Green
} catch {
    Write-Host "Python not found. Please install Python 3.9+ from https://python.org" -ForegroundColor Red
    exit 1
}

# Create venv if not exists
if (-not (Test-Path "venv")) {
    Write-Host "Creating virtual environment..." -ForegroundColor Yellow
    python -m venv venv
}

# Activate venv and install
Write-Host "Installing dependencies..." -ForegroundColor Yellow
& .\venv\Scripts\Activate.ps1
pip install -r requirements.txt

# Create .env if not exists
if (-not (Test-Path ".env")) {
    Write-Host "Creating .env from .env.example..." -ForegroundColor Yellow
    Copy-Item .env.example .env
    Write-Host "Edit Backend\.env if you need to change MongoDB URI or DB name." -ForegroundColor Cyan
}

# Ensure uploads directory exists
if (-not (Test-Path "uploads")) {
    New-Item -ItemType Directory -Path "uploads" | Out-Null
    Write-Host "Created uploads directory." -ForegroundColor Green
}

Write-Host ""
Write-Host "Backend setup complete!" -ForegroundColor Green
Write-Host "Start the server with: cd Backend && .\venv\Scripts\Activate.ps1 && uvicorn main:app --reload --host 0.0.0.0 --port 8000" -ForegroundColor Cyan
