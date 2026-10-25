@echo off
chcp 65001 >nul
color 0A
title UpNexa :: Website ^& Frontend (Port 5173)
mode con cols=80 lines=26

cls
echo.
echo  ╔══════════════════════════════════════════════════════════════════════╗
echo  ║                                                                      ║
echo  ║                🌐 UPNEXA WEBSITE ^& FRONTEND PORTAL 🌐               ║
echo  ║                                                                      ║
echo  ╚══════════════════════════════════════════════════════════════════════╝
echo.
echo  [📁] Location : E:\UpNexa.com\UpNexa\artifacts\upnexa
echo  [🌐] Status   : Launching Frontend Application on http://localhost:5173
echo  [⚡] Backend  : Integrated with API on port 3000
echo.
echo  ──────────────────────────────────────────────────────────────────────
echo.

cd /d "E:\UpNexa.com\UpNexa\artifacts\upnexa"

:: تعيين المتغيرات البيئية المطلوبة لتشغيل التطبيق
set NODE_ENV=development
set PORT=5173
set BASE_PATH=/
set NEXT_PUBLIC_SUPABASE_URL=https://idiioturdszdbnyecfrw.supabase.co
set NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_Ec2LPnnGKd_hZdx65WH73A_THoioZTi

echo  [🚀] Starting Vite development server...
echo.

pnpm dev

pause