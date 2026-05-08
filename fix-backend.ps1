# Fix Backend MongoDB Connection
# Run this script from PowerShell

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Backend MongoDB Connection Fixer" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check current directory
$currentDir = Get-Location
Write-Host "Current Directory: $currentDir" -ForegroundColor Yellow
Write-Host ""

# Check if we're in the right place
if (Test-Path ".\backend\.env") {
    Write-Host "[OK] Found backend/.env file" -ForegroundColor Green
} else {
    Write-Host "[WARNING] backend/.env not found" -ForegroundColor Red
    Write-Host "Creating .env file..." -ForegroundColor Yellow
    
    $envContent = @"
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ai-calling
AI_API_KEY=demo_api_key_12345
AI_API_URL=https://api.ai-service.com/v1
BACKEND_URL=http://localhost:5000
NODE_ENV=development
JWT_SECRET=your_super_secret_jwt_key_change_in_production_12345
"@
    
    if (Test-Path ".\backend") {
        $envContent | Out-File -FilePath ".\backend\.env" -Encoding UTF8
        Write-Host "[OK] Created backend/.env file" -ForegroundColor Green
    } else {
        Write-Host "[ERROR] backend folder not found!" -ForegroundColor Red
        Write-Host "Please run this script from the 'calling' folder" -ForegroundColor Yellow
        pause
        exit
    }
}

Write-Host ""
Write-Host "Checking MongoDB..." -ForegroundColor Cyan

# Check if MongoDB service exists
$mongoService = Get-Service -Name "MongoDB" -ErrorAction SilentlyContinue

if ($mongoService) {
    if ($mongoService.Status -eq "Running") {
        Write-Host "[OK] MongoDB is running" -ForegroundColor Green
    } else {
        Write-Host "[WARNING] MongoDB is stopped. Starting..." -ForegroundColor Yellow
        Start-Service -Name "MongoDB"
        Start-Sleep -Seconds 2
        Write-Host "[OK] MongoDB started" -ForegroundColor Green
    }
} else {
    Write-Host "[ERROR] MongoDB service not found" -ForegroundColor Red
    Write-Host ""
    Write-Host "Please install MongoDB from:" -ForegroundColor Yellow
    Write-Host "https://www.mongodb.com/try/download/community" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "Or use MongoDB Atlas (cloud):" -ForegroundColor Yellow
    Write-Host "Check BACKEND_START_GUIDE.md for instructions" -ForegroundColor Cyan
    Write-Host ""
    $continue = Read-Host "Continue anyway? (y/n)"
    if ($continue -ne "y") {
        exit
    }
}

Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "Starting Backend Server..." -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

Set-Location ".\backend"
npm start
