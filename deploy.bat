@echo off
echo ========================================
echo   Kolmakanda Blood Donation Website
echo   Netlify Deployment Script
echo ========================================
echo.

echo Step 1: Building production version...
call npm run build

echo.
echo Step 2: Checking build output...
if exist "out" (
    echo ✅ Build successful! 'out' folder created.
    echo.
    echo ========================================
    echo   DEPLOYMENT INSTRUCTIONS
    echo ========================================
    echo.
    echo 1. Go to: https://netlify.com
    echo 2. Sign up/Login with GitHub
    echo 3. Click "Add new site" → "Deploy manually"
    echo 4. Drag the 'out' folder to Netlify
    echo 5. Wait for deployment to complete
    echo 6. Get your live URL!
    echo.
    echo Admin Access:
    echo URL: your-site.netlify.app/admin/login
    echo Email: admin@kalmakandaybdf.org
    echo Password: KYBDF@2024
    echo.
    echo ========================================
    echo   FILES READY FOR DEPLOYMENT
    echo ========================================
    dir out /b
    echo.
    echo ✅ Ready to deploy! Follow the instructions above.
) else (
    echo ❌ Build failed! 'out' folder not found.
    echo Please check for errors and try again.
)

echo.
echo Press any key to open Netlify website...
pause >nul
start https://netlify.com

echo.
echo Deployment script completed!
pause