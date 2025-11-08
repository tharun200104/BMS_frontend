@echo off
title BMS-ADMIN Auto Installer
cls

echo ---------------------------------------------
echo   BMS-ADMIN FRONTEND AUTO INSTALLER
echo ---------------------------------------------
echo.

echo Checking Node.js installation...
node -v >nul 2>&1
IF %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js is NOT installed!
    echo Please install Node.js from https://nodejs.org
    pause
    exit /b
)

echo ✅ Node.js found!
echo.

echo 📦 Installing project dependencies...
call npm install

echo 📥 Installing required libraries (react-router-dom, axios, lucide-react)...
call npm install react-router-dom axios lucide-react

echo.
echo ---------------------------------------------
echo ✅ INSTALLATION COMPLETED SUCCESSFULLY!
echo ---------------------------------------------
echo.

exit
