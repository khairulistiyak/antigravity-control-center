@echo off
chcp 65001 >nul
title Antigravity Control Center
where node >nul 2>&1
if errorlevel 1 (
  echo.
  echo  [ERROR] Node.js is required to run Antigravity Control Center.
  echo  Download Node.js LTS from: https://nodejs.org/
  echo.
  pause
  exit /b 1
)
node "%~dp0server.mjs" %*
if errorlevel 1 pause
