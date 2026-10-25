@echo off
chcp 65001 >nul
title UPNEXA WEB Vite :5173 - API :5000
cd /d E:\UpNexa.com\UpNexa
if errorlevel 1 (
  echo ERROR: cannot cd to E:\UpNexa.com\UpNexa
  pause
  exit /b 1
)
set PORT=5173
set VITE_API_URL=http://localhost:5000/api
set VITE_APP_URL=http://localhost:5173
echo UPNEXA WEB -^> http://localhost:5173
call pnpm run dev:web
echo.
echo Exit code: %ERRORLEVEL%
pause