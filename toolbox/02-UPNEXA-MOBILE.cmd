@echo off
chcp 65001 >nul
title UPNEXA MOBILE Metro :8083 - API :5000
cd /d E:\UpNexa.com\UpNexa\artifacts\mobile
if errorlevel 1 (
  echo ERROR: cannot cd to mobile artifact
  pause
  exit /b 1
)
set EXPO_PORT=8083
set METRO_PORT=8083
set EXPO_PUBLIC_API_URL=http://localhost:5000
echo UPNEXA Expo -^> :8083
call pnpm exec expo start --port 8083 --host lan
echo.
echo Exit code: %ERRORLEVEL%
pause