@echo off
echo ========================================================
echo   Starting Sunnah Circle Multi-Vendor Platform
echo ========================================================
echo.

echo [1/4] Starting Sunnah Circle REST API (Port: 5000)...
start "Sunnah Circle API (5000)" cmd /k "cd /d "%~dp0backend-api" && npm run dev"

timeout /t 3 /nobreak >nul

echo [2/4] Starting Sunnah Circle Storefront (Port: 3000)...
start "Sunnah Circle Storefront (3000)" cmd /k "cd /d "%~dp0customer-portal" && npm run dev"

echo [3/4] Starting Sunnah Circle Seller Center (Port: 3001)...
start "Sunnah Circle Seller Center (3001)" cmd /k "cd /d "%~dp0vendor-portal" && npm run dev"

echo [4/4] Starting Sunnah Circle Super Admin (Port: 3002)...
start "Sunnah Circle Admin (3002)" cmd /k "cd /d "%~dp0admin-portal" && npm run dev"

echo.
echo ========================================================
echo  All 4 Sunnah Circle modules are launching!
echo  - Customer Store:   http://localhost:3000
echo  - Seller Center:    http://localhost:3001
echo  - Admin Portal:     http://localhost:3002
echo  - Backend API:      http://localhost:5000
echo ========================================================
pause
