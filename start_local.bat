@echo off
title Kerno — Local Java Compiler Server
cd /d "%~dp0"
echo Checking Python dependencies...
python -m pip install --quiet -r backend\requirements.txt
if errorlevel 1 (
  echo Failed to install Python packages. Please check your internet connection.
  pause
  exit /b 1
)
echo Starting server on http://127.0.0.1:8000 ...
start /b cmd /c "timeout /t 2 /nobreak >nul && start http://127.0.0.1:8000"
python backend\server.py
pause
