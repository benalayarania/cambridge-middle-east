@echo off
title Cambridge Middle East - dev server
cd /d "%~dp0"
echo.
echo  Cambridge Middle East - live development preview
echo  -------------------------------------------------
echo  1/3 Installing packages (needed once for the new Arabic fonts)...
call npm install
if errorlevel 1 (
  echo.
  echo  npm install failed. Is Node.js installed? Try: node -v
  pause
  exit /b 1
)
echo.
echo  2/3 Opening Microsoft Edge in 8 seconds:
echo      - desktop window : http://localhost:5173/
echo      - mobile window  : http://localhost:5173/ar   (390 x 844, Arabic)
start "" cmd /c "timeout /t 8 /nobreak >nul & start msedge --new-window http://localhost:5173/ & start msedge --user-data-dir=%TEMP%\cme-mobile-edge --no-first-run --app=http://localhost:5173/ar --window-size=390,844 --window-position=1100,40"
echo.
echo  3/3 Starting the dev server. KEEP THIS WINDOW OPEN.
echo      Every change saved to this folder refreshes Edge automatically.
echo.
call npm run dev
pause
