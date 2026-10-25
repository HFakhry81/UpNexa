@echo off
chcp 65001 >nul
title UPNEXA API :5000 - DB upnexa_db@5433
cd /d E:\UpNexa.com\UpNexa
if errorlevel 1 (
  echo ERROR: cannot cd to E:\UpNexa.com\UpNexa
  pause
  exit /b 1
)
echo Loading local side-by-side env...
if exist .env.development.local (
  for /f "usebackq eol=# tokens=1,* delims==" %%A in (".env.development.local") do (
    if not "%%A"=="" set "%%A=%%B"
  )
)
set NODE_ENV=development
set PORT=5000
if not defined DATABASE_URL set DATABASE_URL=postgresql://postgres:123456@localhost:5433/upnexa_db
echo UPNEXA API -^> http://localhost:5000
echo DB -^> %DATABASE_URL%
call pnpm run dev:api
echo.
echo Exit code: %ERRORLEVEL%
pause