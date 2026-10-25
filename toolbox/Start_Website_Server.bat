@echo off
chcp 65001 >nul
color 0B
title FANNI - Backend API (Port 3000)
mode con cols=80 lines=24

cls
echo.
echo  ╔══════════════════════════════════════════════════════════════════════╗
echo  ║                                                                      ║
echo  ║                🚀 FANNI ^& UPNEXA BACKEND API SERVER 🚀               ║
echo  ║                                                                      ║
echo  ╚══════════════════════════════════════════════════════════════════════╝
echo.
echo  [📁] Location : E:\UpNexa.com\Fanni
echo  [🔌] Port     : 3000 ^(Dedicated API Server^)
echo  [🌐] Frontend : Runs separately on port 5173
echo.
echo  ──────────────────────────────────────────────────────────────────────
echo  [⏳] Initializing backend services and local server script...
echo  ──────────────────────────────────────────────────────────────────────
echo.
call "E:\UpNexa.com\Fanni\scripts\run-local-server.cmd"
pause