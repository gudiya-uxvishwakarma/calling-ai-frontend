@echo off
echo ========================================
echo MongoDB Status Checker
echo ========================================
echo.

echo Checking if MongoDB service is running...
sc query MongoDB | find "RUNNING" >nul
if %errorlevel% == 0 (
    echo [SUCCESS] MongoDB is running!
    echo.
    goto :start_server
) else (
    echo [WARNING] MongoDB is not running
    echo.
    echo Attempting to start MongoDB service...
    net start MongoDB
    if %errorlevel% == 0 (
        echo [SUCCESS] MongoDB started successfully!
        echo.
        goto :start_server
    ) else (
        echo [ERROR] Failed to start MongoDB
        echo.
        echo Please install MongoDB from:
        echo https://www.mongodb.com/try/download/community
        echo.
        echo Or check MONGODB_SETUP.md for detailed instructions
        echo.
        pause
        exit /b 1
    )
)

:start_server
echo ========================================
echo Starting Backend Server...
echo ========================================
echo.
npm start
