@echo off
echo ========================================
echo   DriveLux Car Rental - Setup Script
echo ========================================
echo.

echo [1/4] Installing backend packages...
cd backend
call npm install
if %errorlevel% neq 0 (
  echo ERROR: Backend npm install failed!
  pause
  exit /b 1
)

echo.
echo [2/4] Seeding database with cars and admin user...
call node seed.js
if %errorlevel% neq 0 (
  echo ERROR: Seeding failed! Check your MongoDB connection string in backend/.env
  pause
  exit /b 1
)

echo.
echo [3/4] Installing frontend packages...
cd ../frontend
call npm install
if %errorlevel% neq 0 (
  echo ERROR: Frontend npm install failed!
  pause
  exit /b 1
)

echo.
echo ========================================
echo   Setup Complete!
echo ========================================
echo.
echo To run the project, open TWO terminals:
echo.
echo   Terminal 1 (Backend):
echo     cd backend
echo     npm run dev
echo.
echo   Terminal 2 (Frontend):
echo     cd frontend
echo     npm start
echo.
echo Admin login: admin@carrental.com / Admin@123
echo.
pause
