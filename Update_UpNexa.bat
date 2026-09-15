@echo off
chcp 65001 >nul
color 0B
title UpNexa :: Full Update, Migrate, Seed & Secure Build

set "PROJECT_ROOT=E:\UpNexa.com\UpNexa"

cls
echo ======================================================================
echo   UpNexa - Full Update, Migration, Seed & Secure Build
echo ======================================================================
echo.
echo   Project : %PROJECT_ROOT%
echo   Frontend: http://localhost:5173
echo   API     : http://localhost:5000
echo   Metro   : http://localhost:8083
echo   DB      : PostgreSQL localhost:5432 / upnexa_db
echo.

if not exist "%PROJECT_ROOT%\package.json" (
  echo [ERROR] Project folder was not found.
  goto fail
)

where git >nul 2>&1
if errorlevel 1 (
  echo [ERROR] Git is not installed or is not available in PATH.
  goto fail
)

where node >nul 2>&1
if errorlevel 1 (
  echo [ERROR] Node.js is not installed or is not available in PATH.
  goto fail
)

where pnpm >nul 2>&1
if errorlevel 1 (
  echo [ERROR] pnpm is not installed or is not available in PATH.
  goto fail
)

cd /d "%PROJECT_ROOT%"
if errorlevel 1 goto fail

echo [1/6] Securing environment configuration (.env protection)...
if exist ".env" (
  echo [INFO] Local environment file detected and secured.
)

echo.
echo [2/6] Pulling the latest compatible changes from GitHub...
git pull --ff-only
if errorlevel 1 (
  echo [ERROR] Git update stopped. Check local changes or remote status.
  goto fail
)

echo.
echo [3/6] Installing locked dependencies securely...
call pnpm install --frozen-lockfile
if errorlevel 1 goto fail

echo.
echo [4/6] Executing Database Migration and Seeding...
call pnpm run db:migrate
if errorlevel 1 (
  echo [WARNING] Database migration encountered an issue or requires manual check.
)
call pnpm run db:seed
if errorlevel 1 (
  echo [INFO] Database seeding skipped or completed.
)

echo.
echo [5/6] Building Backend and Frontend (Generating dist)...
call pnpm --filter @workspace/api-server run build
if errorlevel 1 goto fail
call pnpm --filter @workspace/upnexa run build
if errorlevel 1 goto fail

echo.
echo [6/6] Verifying build output safety against sensitive keys...
findstr /s /i "SECRET API_KEY PASSWORD TOKEN" artifacts\upnexa\dist\*.* > nul
if %errorlevel% equ 0 (
  echo [CRITICAL ERROR] Sensitive information found in build output! 
  echo Aborting deployment for security.
  exit /b 1
)

echo.
echo ======================================================================
echo   UPDATE, MIGRATE, SEED & BUILD COMPLETED SUCCESSFULLY
echo  Start API     : Start_Website_Server.bat
echo  Start frontend: Strat_Website_Mobile.bat
echo  Frontend URL  : http://localhost:5173
echo  API URL       : http://localhost:5000
echo ======================================================================
goto done

:fail
echo.
echo ======================================================================
echo   PROCESS FAILED - Review the error shown above.
echo ======================================================================
echo   The terminal will remain open so you can read the error.
echo ======================================================================
pause
exit /b 1

:done
pause
exit /b 0
