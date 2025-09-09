@echo off
REM AL IMDAD TRAVELS - Deployment Script for Hostinger (Windows)
REM This script automates the build and deployment process

echo 🚀 Starting deployment process for AL IMDAD TRAVELS...

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Node.js is not installed. Please install Node.js first.
    pause
    exit /b 1
)

REM Check if npm is installed
npm --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] npm is not installed. Please install npm first.
    pause
    exit /b 1
)

echo [INFO] Node.js version: 
node --version
echo [INFO] npm version: 
npm --version

REM Install dependencies
echo [INFO] Installing dependencies...
call npm install
if errorlevel 1 (
    echo [ERROR] Failed to install dependencies
    pause
    exit /b 1
)
echo [SUCCESS] Dependencies installed successfully

REM Run linting
echo [INFO] Running linting...
call npm run lint
if errorlevel 1 (
    echo [WARNING] Linting failed, but continuing with build
) else (
    echo [SUCCESS] Linting passed
)

REM Build the project
echo [INFO] Building project for production...
call npm run build
if errorlevel 1 (
    echo [ERROR] Build failed
    pause
    exit /b 1
)
echo [SUCCESS] Build completed successfully

REM Check if dist folder exists
if not exist "dist" (
    echo [ERROR] dist folder not found. Build may have failed.
    pause
    exit /b 1
)

REM Create deployment package
echo [INFO] Creating deployment package...
set DEPLOY_DIR=deployment-%date:~-4,4%%date:~-10,2%%date:~-7,2%-%time:~0,2%%time:~3,2%%time:~6,2%
set DEPLOY_DIR=%DEPLOY_DIR: =0%
mkdir "%DEPLOY_DIR%"
xcopy "dist\*" "%DEPLOY_DIR%\" /E /I /Y

REM Create deployment info file
echo AL IMDAD TRAVELS - Deployment Package > "%DEPLOY_DIR%\DEPLOYMENT_INFO.txt"
echo Generated on: %date% %time% >> "%DEPLOY_DIR%\DEPLOYMENT_INFO.txt"
echo. >> "%DEPLOY_DIR%\DEPLOYMENT_INFO.txt"
echo Deployment Instructions: >> "%DEPLOY_DIR%\DEPLOYMENT_INFO.txt"
echo 1. Upload all contents of this folder to your Hostinger public_html directory >> "%DEPLOY_DIR%\DEPLOYMENT_INFO.txt"
echo 2. Ensure index.html is in the root directory >> "%DEPLOY_DIR%\DEPLOYMENT_INFO.txt"
echo 3. Test the website functionality >> "%DEPLOY_DIR%\DEPLOYMENT_INFO.txt"
echo 4. Update DNS if needed >> "%DEPLOY_DIR%\DEPLOYMENT_INFO.txt"
echo. >> "%DEPLOY_DIR%\DEPLOYMENT_INFO.txt"
echo Files included: >> "%DEPLOY_DIR%\DEPLOYMENT_INFO.txt"
echo - index.html (main entry point) >> "%DEPLOY_DIR%\DEPLOYMENT_INFO.txt"
echo - assets/ (CSS, JS, images) >> "%DEPLOY_DIR%\DEPLOYMENT_INFO.txt"
echo - videos/ (background videos) >> "%DEPLOY_DIR%\DEPLOYMENT_INFO.txt"
echo. >> "%DEPLOY_DIR%\DEPLOYMENT_INFO.txt"
echo Contact: info@alimdadtravels.com >> "%DEPLOY_DIR%\DEPLOYMENT_INFO.txt"
echo Phone: +92 21 111 800 600 >> "%DEPLOY_DIR%\DEPLOYMENT_INFO.txt"

echo [SUCCESS] Deployment package created: %DEPLOY_DIR%

REM Show deployment instructions
echo.
echo [INFO] 📋 Deployment Instructions:
echo 1. Upload all contents from '%DEPLOY_DIR%' to your Hostinger public_html directory
echo 2. Ensure index.html is in the root directory
echo 3. Test the website functionality
echo 4. Update DNS if needed
echo.
echo [INFO] 📁 Files to upload:
dir "%DEPLOY_DIR%"

REM Optional: Create zip file
set /p CREATE_ZIP="Do you want to create a zip file for easy upload? (y/n): "
if /i "%CREATE_ZIP%"=="y" (
    echo [INFO] Creating zip file...
    powershell Compress-Archive -Path "%DEPLOY_DIR%" -DestinationPath "%DEPLOY_DIR%.zip" -Force
    echo [SUCCESS] Zip file created: %DEPLOY_DIR%.zip
)

echo.
echo [SUCCESS] 🎉 Deployment package ready!
echo [INFO] Next steps:
echo 1. Upload files to Hostinger
echo 2. Test website functionality
echo 3. Update contact information if needed
echo.
echo [INFO] For support: info@alimdadtravels.com
pause

