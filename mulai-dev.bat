@echo off
cd /d "%~dp0"
set "NODE_CMD=node"
where node >nul 2>nul
if errorlevel 1 (
  if exist "%ProgramFiles%\nodejs\node.exe" (
    set "NODE_CMD=%ProgramFiles%\nodejs\node.exe"
  ) else if exist "%ProgramFiles(x86)%\nodejs\node.exe" (
    set "NODE_CMD=%ProgramFiles(x86)%\nodejs\node.exe"
  ) else (
    echo [ERROR] Node.js tidak ditemukan. Pasang Node.js terlebih dahulu.
    pause
    exit /b 1
  )
)
"%NODE_CMD%" dev-server.js --open
if errorlevel 1 pause
