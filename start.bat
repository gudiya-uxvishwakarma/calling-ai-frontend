@echo off
REM AI Calling System - Startup Script for Windows
REM This script starts both frontend and backend

echo.
echo 🚀 Starting AI Calling System...
echo.

REM Check if node_modules exists in frontend
if not exist "node_modules" (
    echo 📦 Installing frontend dependencies...
    call npm install
)

REM Check if node_modules exists in backend
if not exist "backend\node_modules" (
    echo 📦 Installing backend dependencies...
    cd backend
    call npm install
    cd ..
)

REM Check if .env exists
if not exist ".env" (
    echo ⚙️  Creating frontend .env file...
    copy .env.example .env
)

if not exist "backend\.env" (
    echo ⚙️  Creating backend .env file...
    copy backend\.env.example backend\.env
    echo ⚠️  Please configure backend\.env with your MongoDB URI and AI API credentials
)

echo.
echo ✅ Setup complete!
echo.
echo Checking MongoDB...
echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
sc query MongoDB | find "RUNNING" >nul
if %errorlevel% == 0 (
    echo ✅ MongoDB is running
) else (
    echo ⚠️  MongoDB is not running. Attempting to start...
    net start MongoDB >nul 2>&1
    if %errorlevel% == 0 (
        echo ✅ MongoDB started successfully
    ) else (
        echo ❌ MongoDB not found or failed to start
        echo.
        echo Please install MongoDB from:
        echo https://www.mongodb.com/try/download/community
        echo.
        echo Or check backend\MONGODB_SETUP.md for instructions
        echo.
        echo Press any key to continue anyway (backend will show error)...
        pause >nul
    )
)
echo.
echo Starting services...
echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
echo.

REM Start backend in new window
echo 🔧 Starting Backend on http://localhost:5000
start "AI Calling Backend" cmd /k "cd backend && npm start"

REM Wait a bit for backend to start
timeout /t 3 /nobreak >nul

REM Start frontend
echo 🎨 Starting Frontend on http://localhost:5173
echo.
echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
echo ✨ AI Calling System is running!
echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
echo.
echo 📱 Frontend: http://localhost:5173
echo 🔧 Backend:  http://localhost:5000
echo 📊 Health:   http://localhost:5000/health
echo.
echo Press Ctrl+C to stop frontend (backend runs in separate window)
echo.

npm run dev
