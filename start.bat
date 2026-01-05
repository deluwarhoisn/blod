@echo off
echo Starting Kolmakanda Blood Donation Foundation Website...
echo.

echo Installing frontend dependencies...
call npm install

echo.
echo Starting frontend development server...
start cmd /k "npm run dev"

echo.
echo Starting backend server...
cd server
start cmd /k "npm install && npm run dev"

echo.
echo Both servers are starting...
echo Frontend: http://localhost:3000
echo Backend: http://localhost:5000
echo.
pause